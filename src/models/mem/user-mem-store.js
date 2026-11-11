import { v4 } from "uuid";

let users = [];

export const userMemStore = {
  async getAllUsers() {
    return users;
  },

  async addUser(user) {
    user._id = v4();
    users.push(user);
    return user;
  },

  async getUserById(id) {
    let u = users.find((user) => user._id === id);
    if (u === undefined) u = null;
    return u;
  },

  async getUserByEmail(email) {
    let u = users.find((user) => user.email === email);
    if (u === undefined) u = null;
    return u;
  },

  async deleteUserById(id) {
    const index = users.findIndex((user) => user._id === id);
    if (index !== -1) users.splice(index, 1);
  },

  async deleteAll() {
    users = [];
  },

  async getAllUsersForAdmin() {
    return users.select("-password").sort({ lastName: 1, firstName: 1 });
  },

  async updateUser(user, updatedUser) {
    const userDoc = await users.findOne({ _id: user._id });
    if (!userDoc) {
      return null;
    }
    userDoc.firstName = updatedUser.firstName;
    userDoc.lastName = updatedUser.lastName;
    userDoc.email = updatedUser.email;
    if (updatedUser.password) {
      userDoc.password = updatedUser.password;
    }
    const existingUser = await users.findOne({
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
