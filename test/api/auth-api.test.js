import { assert } from "chai";
import { placemarkService } from "./placemark-service.js";
import { decodeToken } from "../../src/api/jwt-utils.js";
import { admin, adminCredentials, maggie, maggieCredentials } from "../fixtures.js";

suite("Authentication API tests", async () => {
  setup(async () => {
    placemarkService.clearAuth();
    await placemarkService.createUser(maggie);
    await placemarkService.authenticate(maggieCredentials);
    await placemarkService.deleteAllUsers();
  });

  test("authenticate", async () => {
    const returnedUser = await placemarkService.createUser(maggie);
    const response = await placemarkService.authenticate(maggieCredentials);
    assert(response.success);
    assert.isDefined(response.token);
  });

  test("verify Token", async () => {
    const returnedUser = await placemarkService.createUser(maggie);
    const response = await placemarkService.authenticate(maggieCredentials);
    const userInfo = decodeToken(response.token);
    assert.equal(userInfo.email, returnedUser.email);
    assert.equal(userInfo.userId, returnedUser._id);
  });

  test("valid credentials return a token", async () => {
    await placemarkService.createUser(maggie);
    const response = await placemarkService.authenticate(maggieCredentials);
    assert.isTrue(response.success);
    assert.isString(response.token);
    assert.isNotEmpty(response.token);
  });

  test("rejects an incorrect password", async () => {
    try {
      await placemarkService.authenticate({
        email: maggieCredentials.email,
        password: "wrong-password",
      });
      assert.fail("Invalid credentials should be rejected");
    } catch (error) {
      assert.equal(error.response.status, 401);
    }
  });

  test("rejects an unknown email", async () => {
    try {
      await placemarkService.authenticate({
        email: "unknown@example.com",
        password: maggieCredentials.password,
      });
      assert.fail("Invalid credentials should be rejected");
    } catch (error) {
      assert.equal(error.response.status, 401);
    }
  });

  test("rejects a protected route without a token", async () => {
    await placemarkService.clearAuth();
    try {
      await placemarkService.getAllUsers();
      assert.fail("Unauthenticated users should be rejected");
    } catch (error) {
      assert.equal(error.response.status, 401);
    }
  });
});
