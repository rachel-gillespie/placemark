import { assert } from "chai";
import { db } from "../../src/models/db.js";
import { testLocations, testBirds, curlew, saltee, wexford, testUsers } from "../fixtures.js";
import { assertSubset } from "../test-utils.js";

suite("Bird Model tests", () => {

  let salteeList = null;

  setup(async () => {
    db.init("mongo");
    await db.locationStore.deleteAllLocations();
    await db.birdStore.deleteAllBirds();
    salteeList = await db.locationStore.addLocation(saltee);
    for (let i = 0; i < testBirds.length; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      testBirds[i] = await db.birdStore.addBird(salteeList._id, testBirds[i]);
    }
  });

  test("create single bird", async () => {
    const wexfordList = await db.locationStore.addLocation(wexford);
    const bird = await db.birdStore.addBird(salteeList._id, curlew)
    assert.isNotNull(bird._id);
    assertSubset (curlew, bird);
  });

  test("get multiple birds", async () => {
    const birds = await db.birdStore.getBirdsByLocationId(salteeList._id);
    assert.equal(birds.length, testBirds.length)
  });

  test("delete all birds", async () => {
    const birds = await db.birdStore.getAllBirds();
    assert.equal(testBirds.length, birds.length);
    await db.birdStore.deleteAllBirds();
    const newBirds = await db.birdStore.getAllBirds();
    assert.equal(0, newBirds.length);
  });

  test("get a bird - success", async () => {
    const wexfordList = await db.locationStore.addLocation(wexford);
    const bird = await db.birdStore.addBird(wexfordList._id, curlew)
    const newBird = await db.birdStore.getBirdById(bird._id);
    assertSubset (curlew, newBird);
  });

  test("delete one bird - success", async () => {
    await db.birdStore.deleteBird(testBirds[0]._id);
    const birds = await db.birdStore.getAllBirds();
    assert.equal(birds.length, testLocations.length - 1);
    const deletedBird = await db.birdStore.getBirdById(testBirds[0]._id);
    assert.isNull(deletedBird);
  });

  test("get a bird - bad params", async () => {
    assert.isNull(await db.birdStore.getBirdById(""));
    assert.isNull(await db.birdStore.getBirdById());
  });

  test("delete one bird - fail", async () => {
    await db.birdStore.deleteBird("bad-id");
    const birds = await db.birdStore.getAllBirds();
    assert.equal(birds.length, testLocations.length);
  });
});