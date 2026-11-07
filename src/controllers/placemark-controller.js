import { db } from "../models/db.js";
import { BirdSpec, PlacemarkSpec } from "../models/joi-schemas.js";
import { imageStore } from "../models/image-store.js";

// Marks the placemark’s current category as selected, so you don’t need a custom Handlebars helper.
async function getCategoryOptions(placemark) {
  const categories = await db.categoryStore.getAllCategories();
  return categories.map((category) => ({
    ...category,
    selected: String(category._id) === String(placemark.categoryid),
  }));
}

export const placemarkController = {
  index: {
    handler: async function (request, h) {
      const placemark = await db.placemarkStore.getPlacemarkById(request.params.id);
      const categories = await getCategoryOptions(placemark);
      const viewData = {
        title: "Placemark",
        placemark: placemark,
        categories: categories,
      };
      return h.view("placemark", viewData);
    },
  },

  update: {
    validate: {
      payload: PlacemarkSpec,
      options: { abortEarly: false },
      failAction: async function (request, h, error) {
        const placemark = await db.placemarkStore.getPlacemarkById(request.params.id);
        const categories = await getCategoryOptions(placemark);
        return h.view("placemark", { title: "Update placemark error", placemark, categories, errors: error.details }).takeover().code(400);
      },
    },
    handler: async function (request, h) {
      const loggedInUser = request.auth.credentials;
      const placemark = await db.placemarkStore.getPlacemarkById(request.params.id);
      // owner check
      if (!placemark || String(placemark.userid) !== String(loggedInUser._id)) {
        return h.redirect("/dashboard");
      }
      const updatedPlacemark = {
        _id: placemark._id,
        name: request.payload.name,
        desc: request.payload.desc,
        lat: request.payload.lat,
        lng: request.payload.lng,
        categoryid: request.payload.categoryid,
      };
      await db.placemarkStore.updatePlacemark(placemark, updatedPlacemark);
      return h.redirect(`/placemark/${placemark._id}`);
    },
  },

  uploadImage: {
    handler: async function (request, h) {
      try {
        const placemark = await db.placemarkStore.getPlacemarkById(request.params.id);
        const file = request.payload.imagefile;
        if (Object.keys(file).length > 0) {
          const url = await imageStore.uploadImage(request.payload.imagefile);
          placemark.img = url;
          await db.placemarkStore.updatePlacemark(placemark, placemark);
        }
        return h.redirect(`/placemark/${placemark._id}`);
      } catch (err) {
        console.log(err);
        return h.redirect(`/placemark/${placemark._id}`);
      }
    },
    payload: {
      multipart: true,
      output: "data",
      maxBytes: 209715200,
      parse: true,
    },
  },

  addBird: {
    validate: {
      payload: BirdSpec,
      options: { abortEarly: false },
      failAction: async function (request, h, error) {
        const placemark = await db.placemarkStore.getPlacemarkById(request.params.id);
        const categories = await getCategoryOptions(placemark);
        return h.view("placemark", { title: "Add bird error", placemark, categories, errors: error.details }).takeover().code(400);
      },
    },
    handler: async function (request, h) {
      const placemark = await db.placemarkStore.getPlacemarkById(request.params.id);
      const newBird = {
        name: request.payload.name,
        colour: request.payload.colour,
        family: request.payload.family,
      };
      await db.birdStore.addBird(placemark._id, newBird);
      return h.redirect(`/placemark/${placemark._id}`);
    },
  },

  deleteBird: {
    handler: async function (request, h) {
      const placemark = await db.placemarkStore.getPlacemarkById(request.params.id);
      await db.birdStore.deleteBird(request.params.birdid);
      return h.redirect(`/placemark/${placemark._id}`);
    },
  },
};
