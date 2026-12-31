import { assert } from "chai";
import { assertSubset } from "../test-utils.js";
import { placemarkService } from "./placemark-service.js";
import { maggie, maggieCredentials, testUsers } from "../fixtures.js";

const users = new Array(testUsers.length);

suite("User API tests", () => {
  setup(async () => {
    placemarkService.clearAuth();
    await placemarkService.createUser(maggie);
    await placemarkService.authenticate(maggieCredentials);
    await placemarkService.deleteAllUsers();
    for (let i = 0; i < testUsers.length; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      users[i] = await placemarkService.createUser(testUsers[i]);
    }
    await placemarkService.createUser(maggie);
    await placemarkService.authenticate(maggieCredentials);
  });

  teardown(async () => {});

  test("create a user", async () => {
    const newUser = await placemarkService.createUser(maggie);
    assertSubset(
      {
        firstName: maggie.firstName,
        lastName: maggie.lastName,
        email: maggie.email,
      },
      newUser
    );
    assert.isDefined(newUser._id);
    assert.notProperty(newUser, "password");
    assert.notProperty(newUser, "passwordHash");
  });

  test("delete all users", async () => {
    let returnedUsers = await placemarkService.getAllUsers();
    returnedUsers.forEach((user) => {
      assert.notProperty(user, "password");
      assert.notProperty(user, "passwordHash");
    });
    assert.equal(returnedUsers.length, 4);
    await placemarkService.deleteAllUsers();
    await placemarkService.createUser(maggie);
    await placemarkService.authenticate(maggieCredentials);
    returnedUsers = await placemarkService.getAllUsers();
    returnedUsers.forEach((user) => {
      assert.notProperty(user, "password");
      assert.notProperty(user, "passwordHash");
    });
    assert.equal(returnedUsers.length, 1);
  });

  test("get a user", async () => {
    const returnedUser = await placemarkService.getUser(users[0]._id);
    assert.deepEqual(users[0], returnedUser);
    assert.notProperty(returnedUser, "password");
    assert.notProperty(returnedUser, "passwordHash");
  });

  test("get a user - bad id", async () => {
    try {
      const returnedUser = await placemarkService.getUser("1234");
      assert.fail("Should not return a response");
    } catch (error) {
      assert(error.response.data.message === "No User with this id");
      assert.equal(error.response.data.statusCode, 404);
    }
  });

  test("get a user - deleted user", async () => {
    await placemarkService.deleteAllUsers();
    await placemarkService.createUser(maggie);
    await placemarkService.authenticate(maggieCredentials);
    try {
      const returnedUser = await placemarkService.getUser(users[0]._id);
      assert.fail("Should not return a response");
    } catch (error) {
      assert(error.response.data.message === "No User with this id");
      assert.equal(error.response.data.statusCode, 404);
    }
  });

  test("new API users always have the user role", async () => {
    const newUser = await placemarkService.createUser({
      firstName: "Lisa",
      lastName: "Simpson",
      email: "lisa@simpson.com",
      password: "secret",
    });

    assert.equal(newUser.role, "user");
  });

  // test("admin can retrieve all users", async () => {
  //   const allUsers = await placemarkService.getAllUsers();

  //   assert.equal(allUsers.length, 4);
  //   assert.isTrue(allUsers.some((user) => user.role === "admin"));

  //   users.forEach((user) => {
  //     assert.notProperty(user, "password");
  //   });
  // });

  // test("admin can retrieve a specific user", async () => {
  //   const allUsers = await placemarkService.getAllUsers();
  //   const regularUser = allUsers.find((user) => user.role === "user");

  //   const returnedUser = await placemarkService.getUser(regularUser._id);

  //   assert.equal(returnedUser._id, regularUser._id);
  //   assert.equal(returnedUser.role, "user");
  //   assert.notProperty(returnedUser, "password");
  // });

  // test("regular user cannot retrieve all users", async () => {
  //   await placemarkService.authenticate(maggieCredentials);

  //   try {
  //     await placemarkService.getAllUsers();
  //     assert.fail("A regular user should not access the user list");
  //   } catch (error) {
  //     assert.equal(error.response.status, 403);
  //     assert.equal(error.response.data.message, "Administrator access required");
  //   }
  // });

  // test("regular user cannot retrieve a specific user", async () => {
  //   await placemarkService.authenticate(maggieCredentials);

  //   try {
  //     await placemarkService.getUser("123");
  //     assert.fail("A regular user should not access user details");
  //   } catch (error) {
  //     assert.equal(error.response.status, 403);
  //     assert.equal(error.response.data.message, "Administrator access required");
  //   }
  // });

  // test("unauthenticated users cannot access users", async () => {
  //   await placemarkService.clearAuth();

  //   try {
  //     await placemarkService.getAllUsers();
  //     assert.fail("An unauthenticated user should not access users");
  //   } catch (error) {
  //     assert.equal(error.response.status, 401);
  //   }
  // });

  test("rejects a user without an email", async () => {
    try {
      await placemarkService.createUser({
        firstName: "Lisa",
        lastName: "Simpson",
        password: "secret",
      });
      assert.fail("Invalid user should be rejected");
    } catch (error) {
      assert.equal(error.response.status, 500);
    }
  });

  test("rejects a user without a password", async () => {
    try {
      await placemarkService.createUser({
        firstName: "Lisa",
        lastName: "Simpson",
        email: "lisa@simpson.com",
      });
      assert.fail("Invalid user should be rejected");
    } catch (error) {
      assert.equal(error.response.status, 500);
    }
  });

  test("authenticates with the correct password", async () => {
    const session = await placemarkService.authenticate(maggieCredentials);

    assert.isTrue(session.success);
    assert.equal(session.email, maggie.email);
    assert.isString(session.token);
  });

  test("rejects an incorrect password", async () => {
    let error;
    try {
      await placemarkService.authenticate({
        ...maggieCredentials,
        password: "incorrect",
      });
    } catch (err) {
      error = err;
    }

    assert.exists(error);
    assert.equal(error.response.status, 401);
  });
});
