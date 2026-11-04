import { assert } from "chai";
import { assertSubset } from "../test-utils.js";
import { placemarkService } from "./placemark-service.js";
import { maggieCredentials, maggie, saltee, testBirds, curlew } from "../fixtures.js";
import { db } from "../../src/models/db.js";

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
    for (let i = 0; i < testBirds.length; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      await placemarkService.createBird(wexford._id, testBirds[i]);
    }
    let returnedBirds = await placemarkService.getAllBirds();
    assert.equal(returnedBirds.length, testBirds.length);
    for (let i = 0; i < returnedBirds.length; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      const bird = await placemarkService.deleteBird(returnedBirds[i]._id);
    }
    returnedBirds = await placemarkService.getAllBirds();
    assert.equal(returnedBirds.length, 0);
  });

  test("Denormalised placemark", async () => {
    for (let i = 0; i < testBirds.length; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      await placemarkService.createBird(wexford._id, testBirds[i]);
    }
    const returnedPlacemark = await placemarkService.getPlacemark(wexford._id);
    assert.equal(returnedPlacemark.birds.length, testBirds.length);
    for (let i = 0; i < testBirds.length; i += 1) {
      assertSubset(testBirds[i], returnedPlacemark.birds[i]);
    }
  });
});
