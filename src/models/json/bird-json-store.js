import { v4 } from "uuid";
import { db } from "./store-utils.js";

export const birdJsonStore = {
  async getAllBirds() {
    await db.read();
    return db.data.birds;
  },

  async addBird(placemarkId, bird) {
    await db.read();
    bird._id = v4();
    bird.placemarkid = placemarkId;
    db.data.birds.push(bird);
    await db.write();
    return bird;
  },

  async getBirdsByPlacemarkId(id) {
    await db.read();
    let foundBirds = db.data.birds.filter((bird) => bird.placemarkid === id);
    if (!foundBirds) {
      foundBirds = null;
    }
    return foundBirds;
  },

  async getBirdById(id) {
    await db.read();
    let foundBird = db.data.birds.find((bird) => bird._id === id);
    if (!foundBird) {
      foundBird = null;
    }
    return foundBird;
  },

  async getPlacemarkBirds(placemarkId) {
    await db.read();
    let foundBirds = birds.filter((bird) => bird.placemarkid === placemarkId);
    if (!foundBirds) {
      foundBirds = null;
    }
    return foundBirds;
  },

  async deleteBird(id) {
    await db.read();
    const index = db.data.birds.findIndex((bird) => bird._id === id);
    if (index !== -1) db.data.birds.splice(index, 1);
    await db.write();
  },

  async deleteBirdsByUserId(userid) {
    await db.read();
    const index = db.data.birds.findIndex((bird) => bird.placemarkid === userid);
    if (index !== -1) db.data.birds.splice(index, 1);
    await db.write();
  },

  async deleteAllBirds() {
    db.data.birds = [];
    await db.write();
  },

  async updateBird(bird, updatedBird) {
    bird.name = updatedBird.name;
    bird.colour = updatedBird.colour;
    bird.family = updatedBird.family;
    await db.write();
  },
};
