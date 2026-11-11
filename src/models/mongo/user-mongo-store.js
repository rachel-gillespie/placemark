import Mongoose from "mongoose";
import { User } from "./user.js";

export const userMongoStore = {
  async getAllUsers() {
    const users = await User.find().lean();
    return users;
  },

  async getUserById(id) {
    if (Mongoose.isValidObjectId(id)) {
      const user = await User.findOne({ _id: id }).lean();
      return user;
    }
    return null;
  },

  async addUser(user) {
    const newUser = new User(user);
    const userObj = await newUser.save();
    const u = await this.getUserById(userObj._id);
    return u;
  },

  async getUserByEmail(email) {
    const user = await User.findOne({ email: email }).lean();
    return user;
  },

  async deleteUserById(id) {
    try {
      await User.deleteOne({ _id: id });
    } catch (error) {
      console.log("bad id");
    }
  },

  async deleteAll() {
    await User.deleteMany({});
  },

  async getAllUsersForAdmin() {
    return User.find().select("-password").sort({ lastName: 1, firstName: 1 }).lean();
  },

  async updateUser(user, updatedUser) {
    const userDoc = await User.findOne({ _id: user._id });
    if (!userDoc) {
      return null;
    }
    userDoc.firstName = updatedUser.firstName;
    userDoc.lastName = updatedUser.lastName;
    userDoc.email = updatedUser.email;
    if (updatedUser.password) {
      userDoc.password = updatedUser.password;
    }
    const existingUser = await User.findOne({
      email: updatedUser.email,
      _id: { $ne: user._id },
    });
    if (existingUser) {
      throw new Error("Email address is already in use");
    }
    await userDoc.save();
    return this.getUserById(userDoc._id);
  },
};
