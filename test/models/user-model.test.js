import { assert } from "chai";
import Mongoose from "mongoose";
import { assertSubset } from "../test-utils.js";
import { db } from "../../src/models/db.js";
import { admin, maggie, maggieUpdate, testUsers } from "../fixtures.js";

suite("User Model tests", () => {
  setup(async () => {
    db.init("mongo");
    await db.userStore.deleteAll();
    for (let i = 0; i < testUsers.length; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      testUsers[i] = await db.userStore.addUser(testUsers[i]);
    }
  });

  test("create a user", async () => {
    const newUser = await db.userStore.addUser(maggie);
    assertSubset(maggie, newUser);
  });

  test("create a user with the default user role", async () => {
    const newUser = await db.userStore.addUser(maggie);
    assertSubset(maggie, newUser);
    assert.equal(newUser.role, "user");
  });

  test("create an admin user", async () => {
    const newAdmin = await db.userStore.addUser(admin);
    assert.equal(newAdmin.role, "admin");
    assert.equal(newAdmin.email, admin.email);
  });

  test("reject an invalid user role", async () => {
    let error;
    try {
      await db.userStore.addUser({
        firstName: "Invalid",
        lastName: "Role",
        email: "invalid-role@example.com",
        password: "secret",
        role: "superuser",
      });
    } catch (err) {
      error = err;
    }
    assert.instanceOf(error, Mongoose.Error.ValidationError);
  });

  test("get all users for admin without passwords", async () => {
    await db.userStore.addUser({
      firstName: "Zoe",
      lastName: "Adams",
      email: "zoe@example.com",
      password: "secret",
      role: "user",
    });
    await db.userStore.addUser(admin);
    const users = await db.userStore.getAllUsersForAdmin();
    assert.equal(users.length, 5);
    assert.equal(users[0].lastName, "Adams");
    users.forEach((user) => {
      assert.notProperty(user, "password");
      assert.oneOf(user.role, ["user", "admin"]);
    });
  });

  test("delete all users", async () => {
    let returnedUsers = await db.userStore.getAllUsers();
    assert.equal(returnedUsers.length, 3);
    await db.userStore.deleteAll();
    returnedUsers = await db.userStore.getAllUsers();
    assert.equal(returnedUsers.length, 0);
  });

  test("get a user - success", async () => {
    const user = await db.userStore.addUser(maggie);
    const returnedUser1 = await db.userStore.getUserById(user._id);
    assert.deepEqual(user, returnedUser1);
    const returnedUser2 = await db.userStore.getUserByEmail(user.email);
    assert.deepEqual(user, returnedUser2);
  });

  test("delete one user - success", async () => {
    await db.userStore.deleteUserById(testUsers[0]._id);
    const returnedUsers = await db.userStore.getAllUsers();
    assert.equal(returnedUsers.length, testUsers.length - 1);
    const deletedUser = await db.userStore.getUserById(testUsers[0]._id);
    assert.isNull(deletedUser);
  });

  test("get a user - failures", async () => {
    const noUserWithId = await db.userStore.getUserById("123");
    assert.isNull(noUserWithId);
    const noUserWithEmail = await db.userStore.getUserByEmail("no@one.com");
    assert.isNull(noUserWithEmail);
  });

  test("get a user - bad params", async () => {
    let nullUser = await db.userStore.getUserByEmail("");
    assert.isNull(nullUser);
    nullUser = await db.userStore.getUserById("");
    assert.isNull(nullUser);
    nullUser = await db.userStore.getUserById();
    assert.isNull(nullUser);
  });

  test("delete one user - fail", async () => {
    await db.userStore.deleteUserById("bad-id");
    const allUsers = await db.userStore.getAllUsers();
    assert.equal(testUsers.length, allUsers.length);
  });

  test("updating all profile fields", async () => {
    const user = await db.userStore.addUser(maggie);
    await db.userStore.updateUser(user, maggieUpdate);
    const updated = await db.userStore.getUserById(user._id);
    assert.equal(updated.firstName, "Lisa");
    assert.equal(updated.lastName, "Simpson");
    assert.equal(updated.email, "lisa@simpson.com");
    assert.equal(updated.password, "secret1");
  });

  test("updating without changing the password", async () => {
    const user = await db.userStore.addUser(maggie);
    const profileUpdate = {
      firstName: "Lisa",
      lastName: "Simpson",
      email: "lisa@simpson.com",
    };
    const updated = await db.userStore.updateUser(user, profileUpdate);
    assert.equal(updated.password, "secret");
  });

  test("updating a missing user", async () => {
    const missingUser = {
      _id: "507f1f77bcf86cd799439011",
    };
    const result = await db.userStore.updateUser(missingUser, maggieUpdate);
    assert.isNull(result);
  });

  test("duplicate email", async () => {
    const firstUser = await db.userStore.addUser(maggie);
    const secondUser = await db.userStore.addUser({
      ...maggieUpdate,
      email: "another@example.com",
    });
    try {
      await db.userStore.updateUser(firstUser, {
        ...maggieUpdate,
        email: secondUser.email,
      });
      assert.fail("Duplicate email should be rejected");
    } catch (error) {
      assert.equal(error.message, "Email address is already in use");
    }
  });

  test("deleting an account", async () => {
    const user = await db.userStore.addUser(maggie);
    await db.userStore.deleteUserById(user._id);
    const deletedUser = await db.userStore.getUserById(user._id);
    assert.isNull(deletedUser);
  });
});
