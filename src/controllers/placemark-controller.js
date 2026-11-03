import { db } from "../models/db.js";
import { BirdSpec } from "../models/joi-schemas.js";

export const placemarkController = {
  index: {
    handler: async function (request, h) {
      const placemark = await db.placemarkStore.getPlacemarkById(request.params.id);
      const viewData = {
        title: "Placemark",
        placemark: placemark,
      };
      return h.view("placemark", viewData);
    },
  },

  addBird: {
    validate: {
      payload: BirdSpec,
      options: { abortEarly: false },
      failAction: async function (request, h, error) {
        const placemark = await db.placemarkStore.getPlacemarktById(request.params.id);
        return h.view("placemark", { title: "Add bird error", placemark, errors: error.details }).takeover().code(400);
      },
    },
    handler: async function (request, h) {
      const placemark = await db.placemarkStore.getPlacemarkById(request.params.id);
      const newBird = {
        name: request.payload.name,
        colour: request.payload.colour,
        family: Number(request.payload.family),
      };
      await db.birdStore.addBird(placemark._id, newBird);
      return h.redirect(`/placemark/${placemark._id}`);
    },
  },
  
  deleteBird: {
    handler: async function(request, h) {
      const placemark = await db.placemarkStore.getPlacemarkById(request.params.id);
      await db.birdStore.deleteBird(request.params.birdid);
      return h.redirect(`/placemark/${placemark._id}`);
    },
  },

};
