import { validate } from "uuid";
import { db } from "../models/db.js";
import { PlacemarkSpec } from "../models/joi-schemas.js";

/**
 * Groups placemarks by their category.
 * @param {Array} categories - All categories ({ _id, title }).
 * @param {Array} placemarks - Placemarks to group ({ categoryid, ... }).
 * @returns {{ groups: Array, uncategorised: Array }} Groups that contain
 * placemarks, plus placemarks with no matching category.
 */

function groupByCategory(categories, placemarks) {
  const groups = categories
    .map((category) => ({
      title: category.title,
      placemarks: placemarks.filter((p) => String(p.categoryid) === String(category._id)),
    }))
    .filter((group) => group.placemarks.length > 0);

  const uncategorised = placemarks.filter((p) => !categories.some((category) => String(category._id) === String(p.categoryid)));

  return { groups, uncategorised };
}

export const dashboardController = {
  index: {
    handler: async function (request, h) {
      const loggedInUser = request.auth.credentials;
      const placemarks = await db.placemarkStore.getUserPlacemarks(loggedInUser._id);
      const categories = await db.categoryStore.getAllCategories();
      const { groups, uncategorised } = groupByCategory(categories, placemarks);
      const viewData = {
        title: "Placemark Dashboard",
        user: loggedInUser,
        userIsAdmin: loggedInUser.role === "admin",
        placemarks: placemarks,
        categories: categories,
        groups: groups,
        uncategorised: uncategorised,
      };
      if (loggedInUser.role === "admin") {
        const users = await db.userStore.getAllUsersForAdmin();
        const allPlacemarks = await db.placemarkStore.getAllPlacemarks();
        const allCategories = await db.categoryStore.getAllCategories();
        const allBirds = await db.birdStore.getAllBirds();
        const categoryCounts = allCategories.map((category) => ({
          title: category.title,
          count: allPlacemarks.filter((placemark) => String(placemark.categoryid) === String(category._id)).length,
        }));
        const uncategorisedCount = allPlacemarks.filter((placemark) => !allCategories.some((category) => String(category._id) === String(placemark.categoryid))).length;
        viewData.users = users.map((user) => ({
          ...user,
          canDelete: String(user._id) !== String(loggedInUser._id),
        }));
        viewData.analytics = {
          totalUsers: users.length,
          totalAdmins: users.filter((user) => user.role === "admin").length,
          totalPlacemarks: allPlacemarks.length,
          totalCategories: allCategories.length,
          totalBirds: allBirds.length,
          categoryCounts,
          uncategorisedCount,
        };
      }
      return h.view("dashboard", viewData);
    },
  },

  addPlacemark: {
    validate: {
      payload: PlacemarkSpec,
      options: { abortEarly: false },
      failAction: async function (request, h, error) {
        const loggedInUser = request.auth.credentials;
        const placemarks = await db.placemarkStore.getUserPlacemarks(loggedInUser._id);
        const categories = await db.categoryStore.getAllCategories();
        const { groups, uncategorised } = groupByCategory(categories, placemarks);
        return h
          .view("dashboard", {
            title: "Add Placemark error",
            user: loggedInUser,
            placemarks,
            categories,
            groups,
            uncategorised,
            errors: error.details,
          })
          .takeover()
          .code(400);
      },
    },
    handler: async function (request, h) {
      const loggedInUser = request.auth.credentials;
      const newPlacemark = {
        userid: loggedInUser._id,
        name: request.payload.name,
        desc: request.payload.desc,
        lat: request.payload.lat,
        lng: request.payload.lng,
        categoryid: request.payload.categoryid,
      };
      await db.placemarkStore.addPlacemark(newPlacemark);
      return h.redirect("/dashboard");
    },
  },

  deletePlacemark: {
    handler: async function (request, h) {
      const loggedInUser = request.auth.credentials;
      const placemark = await db.placemarkStore.getPlacemarkById(request.params.id);
      if (String(placemark.userid) !== String(loggedInUser._id)) {
        return h.redirect("/dashboard");
      }
      await db.placemarkStore.deletePlacemarkById(placemark._id);
      return h.redirect("/dashboard");
    },
  },
};
