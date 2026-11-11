import { v4 } from "uuid";

let birds = [];

export const birdMemStore = {
  async getAllBirds() {
    return birds;
  },

  async addBird(placemarkId, bird) {
    bird._id = v4();
    bird.placemarkId = placemarkId;
    birds.push(bird);
    return bird;
  },

  async getBirdsByPlacemarkId(id) {
    return birds.filter((bird) => bird.placemarkId === id);
  },

  async getBirdById(id) {
    let foundBird = birds.find((bird) => bird._id === id);
    if (!foundBird) {
      foundBird = null;
    }
    return foundBird;
  },

  async getPlacemarkBirds(placemarkId) {
    let foundBirds = birds.filter((bird) => bird.placemarkid === placemarkId);
    if (!foundBirds) {
      foundBirds = null;
    }
    return foundBirds;
  },

  async deleteBird(id) {
    const index = birds.findIndex((bird) => bird._id === id);
    if (index !== -1) birds.splice(index, 1);
  },

  async deleteBirdsByUserId(userid) {
    const index = birds.findIndex((bird) => bird.placemarkid === userid);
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
