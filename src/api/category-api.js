import Boom from "@hapi/boom";
import { db } from "../models/db.js";
import { CategorySpec, CategoryArraySpec, CategorySpecPlus, IdSpec } from "../models/joi-schemas.js";
import { validationError } from "./logger.js";
import { requireAdmin } from "./authorizaton.js";

export const categoryApi = {
  find: {
    auth: {
      strategy: "jwt",
    },
    handler: async function () {
      try {
        const categories = await db.categoryStore.getAllCategories();
        return categories;
      } catch (err) {
        return Boom.serverUnavailable("Database Error");
      }
    },
    tags: ["api"],
    description: "Get all categories",
    notes: "Returns all categories",
    response: { schema: CategoryArraySpec, failAction: validationError },
  },

  create: {
    auth: {
      strategy: "jwt",
    },
    pre: [{ method: requireAdmin }],
    handler: async function (request, h) {
      try {
        const category = await db.categoryStore.addCategory(request.payload);
        return h.response(category).code(201);
      } catch (error) {
        return Boom.serverUnavailable("Database Error");
      }
    },
    tags: ["api"],
    description: "Create a category",
    validate: { payload: CategorySpec, failAction: validationError },
    response: { schema: CategorySpecPlus, failAction: validationError },
  },

  deleteOne: {
    auth: {
      strategy: "jwt",
    },
    pre: [{ method: requireAdmin }],
    handler: async function (request, h) {
      try {
        const category = await db.categoryStore.getCategoryById(request.params.id);
        if (!category) {
          return Boom.notFound("No Category with this id");
        }
        await db.categoryStore.deleteCategoryById(category._id);
        return h.response().code(204);
      } catch (err) {
        return Boom.serverUnavailable("No Category with this id");
      }
    },
    tags: ["api"],
    description: "Delete a category",
    validate: { params: { id: IdSpec }, failAction: validationError },
  },
};
