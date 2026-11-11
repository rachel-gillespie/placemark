import Mongoose from "mongoose";
import { Bird } from "./bird.js";

export const birdMongoStore = {
  async getAllBirds() {
    const birds = await Bird.find().lean();
    return birds;
  },

  async addBird(placemarkId, bird) {
    const newBird = new Bird({
      ...bird,
      placemarkid: placemarkId,
    });
    const birdObj = await newBird.save();
    return this.getBirdById(birdObj._id);
  },

  async getBirdsByPlacemarkId(id) {
    const birds = await Bird.find({ placemarkid: id }).lean();
    return birds;
  },

  async getBirdById(id) {
    if (Mongoose.isValidObjectId(id)) {
      const bird = await Bird.findOne({ _id: id }).lean();
      return bird;
    }
    return null;
  },

  async deleteBird(id) {
    try {
      await Bird.deleteOne({ _id: id });
    } catch (error) {
      console.log("bad id");
    }
  },

  async deleteBirdsByUserId(userid) {
    try {
      await Bird.deleteMany({ _id: userid });
    } catch (error) {
      console.log("bad id");
    }
  },

  async deleteAllBirds() {
    await Bird.deleteMany({});
  },

  async updateBird(bird, updatedBird) {
    const birdDoc = await Bird.findOne({ _id: bird._id });
    birdDoc.name = updatedBird.name;
    birdDoc.colour = updatedBird.colour;
    birdDoc.family = updatedBird.family;
    await birdDoc.save();
  },
};
