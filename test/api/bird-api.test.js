import { assert } from "chai";
import { assertSubset } from "../test-utils.js";
import { placemarkService } from "./placemark-service.js";
import { maggie, saltee, testBirds, curlew } from "../fixtures.js";
import { db } from "../../src/models/db.js";

suite("Bird API tests", () => {
  let user = null;
  let wexford = null;

  setup(async () => {
    db.init("json");
    await placemarkService.deleteAllLocations();
    await placemarkService.deleteAllUsers();
    await placemarkService.deleteAllBirds();
    user = await placemarkService.createUser(maggie);
    saltee.userid = user._id;
    wexford = await placemarkService.createPlaylist(saltee);
  });

  teardown(async () => {});

  test("create bird", async () => {
    const returnedBird = await placemarkService.createBird(wexford._id, curlew);
    assertSubset(curlew, returnedBird);
  });

  test("create Multiple birds", async () => {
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

  test("Delete BirdApi", async () => {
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

  test("denormalised playlist", async () => {
    for (let i = 0; i < testBirds.length; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      await placemarkService.createBird(wexford._id, testBirds[i]);
    }
    const returnedPlaylist = await placemarkService.getPlaylist(wexford._id);
    assert.equal(returnedPlaylist.birds.length, testBirds.length);
    for (let i = 0; i < testBirds.length; i += 1) {
      assertSubset(testBirds[i], returnedPlaylist.birds[i]);
    }
  });
});
