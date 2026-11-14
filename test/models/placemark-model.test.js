import { assert } from "chai";
import { EventEmitter } from "events";
import { assertSubset } from "../test-utils.js";
import { db } from "../../src/models/db.js";
import { saltee, testPlacemarks, salteeUpdate } from "../fixtures.js";

// getUserPlacemarks(userid)
// Updating every field, not just name
// Preserving the image field during updates
// Category assignment
// Deleting placemarks belonging to a user
// Empty results for a user with no placemarks
// Invalid/missing required data

EventEmitter.setMaxListeners(25);

suite("Placemark Model tests", () => {
  setup(async () => {
    db.init("mongo");
    await db.placemarkStore.deleteAllPlacemarks();
    for (let i = 0; i < testPlacemarks.length; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      testPlacemarks[i] = await db.placemarkStore.addPlacemark(testPlacemarks[i]);
    }
  });

  test("create a placemark", async () => {
    const placemark = await db.placemarkStore.addPlacemark(saltee);
    assertSubset(saltee, placemark);
    assert.isDefined(placemark._id);
  });

  test("delete all placemarks", async () => {
    let returnedPlacemarks = await db.placemarkStore.getAllPlacemarks();
    assert.equal(returnedPlacemarks.length, 3);
    await db.placemarkStore.deleteAllPlacemarks();
    returnedPlacemarks = await db.placemarkStore.getAllPlacemarks();
    assert.equal(returnedPlacemarks.length, 0);
  });

  test("get a placemark - success", async () => {
    const placemark = await db.placemarkStore.addPlacemark(saltee);
    const returnedPlacemark = await db.placemarkStore.getPlacemarkById(placemark._id);
    assertSubset(saltee, placemark);
  });

  test("delete one placemark - success", async () => {
    const id = testPlacemarks[0]._id;
    await db.placemarkStore.deletePlacemarkById(id);
    const returnedPlacemarks = await db.placemarkStore.getAllPlacemarks();
    assert.equal(returnedPlacemarks.length, testPlacemarks.length - 1);
    const deletedPlacemark = await db.placemarkStore.getPlacemarkById(id);
    assert.isNull(deletedPlacemark);
  });

  test("get a placemark - bad params", async () => {
    assert.isNull(await db.placemarkStore.getPlacemarkById(""));
    assert.isNull(await db.placemarkStore.getPlacemarkById());
  });

  test("delete one placemark - fail", async () => {
    await db.placemarkStore.deletePlacemarkById("bad-id");
    const allPlacemarks = await db.placemarkStore.getAllPlacemarks();
    assert.equal(testPlacemarks.length, allPlacemarks.length);
  });

  test("update placemark", async () => {
    const placemark = await db.placemarkStore.addPlacemark(saltee);
    const newPlacemark = await db.placemarkStore.addPlacemark(salteeUpdate);
    await db.placemarkStore.updatePlacemark(placemark, newPlacemark);
    const updated = await db.placemarkStore.getPlacemarkById(placemark._id);
    assert.equal(updated.name, "Saltee");
    assert.equal(updated.desc, "Seabird colonies.");
    assert.equal(updated.lat, 52.15);
    assert.equal(updated.lng, -6.0);
  });
});
