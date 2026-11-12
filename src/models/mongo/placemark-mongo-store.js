import Mongoose from "mongoose";
import { Placemark } from "./placemark.js";
import { birdMongoStore } from "./bird-mongo-store.js";

export const placemarkMongoStore = {
  async getAllPlacemarks() {
    const placemarks = await Placemark.find().lean();
    return placemarks;
  },

  async getPlacemarkById(id) {
    if (Mongoose.isValidObjectId(id)) {
      const placemark = await Placemark.findOne({ _id: id }).lean();
      if (placemark) {
        placemark.birds = await birdMongoStore.getBirdsByPlacemarkId(placemark._id);
      }
      return placemark;
    }
    return null;
  },

  async addPlacemark(placemark) {
    const newPlacemark = new Placemark(placemark);
    const placemarkObj = await newPlacemark.save();
    return this.getPlacemarkById(placemarkObj._id);
  },

  async getUserPlacemarks(id) {
    const placemark = await Placemark.find({ userid: id }).lean();
    return placemark;
  },

  async deletePlacemarkById(id) {
    try {
      await Placemark.deleteOne({ _id: id });
    } catch (error) {
      console.log("bad id");
    }
  },

  async deletePlacemarksByUserId(userid) {
    try {
      await Placemark.deleteMany({ userid });
    } catch (error) {
      console.log("bad id");
    }
  },

  async deleteAllPlacemarks() {
    await Placemark.deleteMany({});
  },

  async updatePlacemark(placemark, updatedPlacemark) {
    const placemarkDoc = await Placemark.findOne({ _id: placemark._id });
    placemarkDoc.name = updatedPlacemark.name;
    placemarkDoc.desc = updatedPlacemark.desc;
    placemarkDoc.lat = updatedPlacemark.lat;
    placemarkDoc.lng = updatedPlacemark.lng;
    placemarkDoc.img = updatedPlacemark.img;
    placemarkDoc.categoryid = updatedPlacemark.categoryid;
    placemarkDoc.img = updatedPlacemark.img;
    await placemarkDoc.save();
  },
};
