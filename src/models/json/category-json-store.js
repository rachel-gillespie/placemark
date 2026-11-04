import { v4 } from "uuid";
import { db } from "./store-utils.js";

export const categoryJsonStore = {
  async getAllCategories() {
    await db.read();
    return db.data.categories;
  },

  async addCategory(category) {
    await db.read();
    category._id = v4();
    db.data.categories.push(bird);
    await db.write();
    return category;
  },

  async getCategoryById(id) {
    await db.read();
    let foundCategory = db.data.categories.find((category) => category._id === id);
    if (!foundCategory) {
      foundCategory = null;
    }
    return foundCategory;
  },

  async deleteCategoryById(id) {
    await db.read();
    const index = db.data.categories.findIndex((category) => category._id === id);
    if (index !== -1) db.data.categories.splice(index, 1);
    await db.write();
  },

  async deleteAllCategories() {
    db.data.categories = [];
    await db.write();
  },
};
