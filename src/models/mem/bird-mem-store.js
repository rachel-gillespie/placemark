import { v4 } from "uuid";

let birds = [];

export const birdMemStore = {
  async getAllBirds() {
    return birds;
  },

  async addBird(locationId, bird) {
    bird._id = v4();
    bird.locationId = locationId;
    birds.push(bird);
    return bird;
  },

  async getBirdsByLocationId(id) {
    return birds.filter((bird) => bird.locationId === id);
  },

  async getBirdById(id) {
    let foundBird = birds.find((bird) => bird._id === id);
    if (!foundBird) {
      foundBird = null;
    }
    return foundBird;
  },

  async getLocationBirds(locationId) {
    let foundBirds = birds.filter((bird) => bird.locationid === locationId);
    if (!foundBirds) {
      foundBirds = null;
    }
    return foundBirds;
  },

  async deleteBird(id) {
    const index = birds.findIndex((bird) => bird._id === id);
    if (index !== -1) birds.splice(index, 1);
  },

  async deleteAllBirds() {
    birds = [];
  },

  async updateBird(bird, updatedBird) {
    bird.name = updatedBird.name;
    bird.colour = updatedBird.colour;
    bird.family = updatedBird.family;
  },
};
