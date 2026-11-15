import { EventEmitter } from "events";
import { assert } from "chai";
import { assertSubset } from "../test-utils.js";
import { placemarkService } from "./placemark-service.js";
import { maggieCredentials, maggie, saltee, testBirds, curlew } from "../fixtures.js";

EventEmitter.setMaxListeners(25);

suite("Bird API tests", () => {
  let user = null;
  let wexford = null;

  setup(async () => {
    placemarkService.clearAuth();
    user = await placemarkService.createUser(maggie);
    await placemarkService.authenticate(maggieCredentials);
    await placemarkService.deleteAllPlacemarks();
    await placemarkService.deleteAllBirds();
    await placemarkService.deleteAllUsers();
    user = await placemarkService.createUser(maggie);
    await placemarkService.authenticate(maggieCredentials);
    saltee.userid = user._id;
    wexford = await placemarkService.createPlacemark(saltee);
  });

  teardown(async () => {});

  test("Create bird", async () => {
    const returnedBird = await placemarkService.createBird(wexford._id, curlew);
    assertSubset(curlew, returnedBird);
  });

  test("Create multiple birds", async () => {
    for (let i = 0; i < testBirds.length; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      await placemarkService.createBird(wexford._id, testBirds[i]);
    }
    const returnedBirds = await placemarkService.getAllBirds();
    assert.equal(returnedBirds.length, testBirds.length);
    for (let i = 0; i < returnedBirds.length; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      const bird = await placemarkService.getBird(returnedBirds[i]._id);
      assertSubset(bird, returnedBirds[i]);
    }
  });

  test("Delete bird", async () => {
    const bird = await placemarkService.createBird(wexford._id, curlew);
    const response = await placemarkService.deleteBird(bird._id);
    assert.equal(response.status, 204);
    try {
      const returnedBird = await placemarkService.getBird(bird._id);
      assert.fail("Should not return a response");
    } catch (error) {
      assert(error.response.data.message === "No bird with this id", "Incorrect Response Message");
    }
  });

  test("Find a bird", async () => {
    const created = await placemarkService.createBird(wexford._id, curlew);
    const returned = await placemarkService.getBird(created._id);
    assert.equal(returned._id, created._id);
  });

  test("Invalid bird ID", async () => {
    try {
      const returnedBird = await placemarkService.getBird("1234");
      assert.fail("Should not return a response");
    } catch (error) {
      assert(error.response.data.message === "No bird with this id");
      assert.equal(error.response.data.statusCode, 404);
    }
  });

  test("Rejects bird without a name", async () => {
    try {
      await placemarkService.createBird({
        colour: "Streaked brown",
        family: "Scolopacidae",
        placemarkid: wexford._id,
      });
      assert.fail("Invalid bird should be rejected");
    } catch (error) {
      assert.equal(error.response.status, 400);
    }
  });

  test("Rejects bird with invalid placemark", async () => {
    test("Rejects bird without a name", async () => {
      try {
        await placemarkService.createBird({
          name: "curlew",
          colour: "Streaked brown",
          family: "Scolopacidae",
          placemarkid: "1234",
        });
        assert.fail("Invalid bird should be rejected");
      } catch (error) {
        assert.equal(error.response.status, 400);
      }
    });
  });
});
