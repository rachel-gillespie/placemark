import { v4 } from "uuid";
import { db } from "./store-utils.js";

export const userJsonStore = {
  async getAllUsers() {
    await db.read();
    return db.data.users;
  },

  async addUser(user) {
    await db.read();
    user._id = v4();
    db.data.users.push(user);
    await db.write();
    return user;
  },

  async getUserById(id) {
    await db.read();
    let u = db.data.users.find((user) => user._id === id);
    if (u === undefined) u = null;
    return u;
  },

  async getUserByEmail(email) {
    await db.read();
    let u = db.data.users.find((user) => user.email === email);
    if (u === undefined) u = null;
    return u;
  },

  async deleteUserById(id) {
    await db.read();
    const index = db.data.users.findIndex((user) => user._id === id);
    if (index !== -1) db.data.users.splice(index, 1);
    await db.write();
  },

  async deleteAll() {
    db.data.users = [];
    await db.write();
  },

  async getAllUsersForAdmin() {
    await db.read();
    return db.data.users.select("-password").sort({ lastName: 1, firstName: 1 });
  },

  async updateUser(user, updatedUser) {
    const userDoc = await user.findOne({ _id: user._id });
    if (!userDoc) {
      return null;
    }
    userDoc.firstName = updatedUser.firstName;
    userDoc.lastName = updatedUser.lastName;
    userDoc.email = updatedUser.email;
    if (updatedUser.password) {
      userDoc.password = updatedUser.password;
    }
    const existingUser = await user.findOne({
      email: updatedUser.email,
      _id: { $ne: user._id },
    });
    if (existingUser) {
      throw new Error("Email address is already in use");
    }
    await userDoc.save();
    return this.getUserById(userDoc._id);
  }
};
