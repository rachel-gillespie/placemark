import { db } from "../models/db.js";
import { BirdSpec } from "../models/joi-schemas.js";

export const locationController = {
  index: {
    handler: async function (request, h) {
      const location = await db.locationStore.getLocationById(request.params.id);
      const viewData = {
        title: "Location",
        location: location,
      };
      return h.view("location", viewData);
    },
  },

  addBird: {
    validate: {
      payload: BirdSpec,
      options: { abortEarly: false },
      failAction: async function (request, h, error) {
        const location = await db.locationStore.getLocationtById(request.params.id);
        return h.view("location", { title: "Add bird error", location, errors: error.details }).takeover().code(400);
      },
    },
    handler: async function (request, h) {
      const location = await db.locationStore.getLocationById(request.params.id);
      const newBird = {
        name: request.payload.name,
        colour: request.payload.colour,
        family: Number(request.payload.family),
      };
      await db.birdStore.addBird(location._id, newBird);
      return h.redirect(`/location/${location._id}`);
    },
  },
  
  deleteBird: {
    handler: async function(request, h) {
      const location = await db.locationStore.getLocationById(request.params.id);
      await db.birdStore.deleteBird(request.params.birdid);
      return h.redirect(`/location/${location._id}`);
    },
  },

};
