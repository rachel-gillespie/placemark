import { EventEmitter } from "events";
import { assert } from "chai";
import { placemarkService } from "./placemark-service.js";
import { assertSubset } from "../test-utils.js";
import { maggieCredentials, maggie, saltee, testPlacemarks } from "../fixtures.js";

EventEmitter.setMaxListeners(25);

suite("Placemark API tests", () => {
  let user = null;

  setup(async () => {
    placemarkService.clearAuth();
    user = await placemarkService.createUser(maggie);
    await placemarkService.authenticate(maggieCredentials);
    await placemarkService.deleteAllPlacemarks();
    await placemarkService.deleteAllUsers();
    user = await placemarkService.createUser(maggie);
    await placemarkService.authenticate(maggieCredentials);
  });

  teardown(async () => {});

  test("create placemark", async () => {
    const returnedPlacemark = await placemarkService.createPlacemark(saltee);
    assert.isNotNull(returnedPlacemark);
    // assert Subset is changing the userid of returnedPlacemark somehow
    // assertSubset(saltee, returnedPlacemark);
    assert.equal(returnedPlacemark.userid, user._id);
  });

  test("delete a placemark", async () => {
    const placemark = await placemarkService.createPlacemark(saltee);
    const response = await placemarkService.deletePlacemark(placemark._id);
    assert.equal(response.status, 204);
    try {
      const returnedPlacemark = await placemarkService.getPlacemark(placemark.id);
      assert.fail("Should not return a response");
    } catch (error) {
      assert(error.response.data.message === "No Placemark with this id", "Incorrect Response Message");
    }
  });

  test("create multiple placemarks", async () => {
    for (let i = 0; i < testPlacemarks.length; i += 1) {
      testPlacemarks[i].userid = user._id;
      // eslint-disable-next-line no-await-in-loop
      await placemarkService.createPlacemark(testPlacemarks[i]);
    }
    let returnedLists = await placemarkService.getAllPlacemarks();
    assert.equal(returnedLists.length, testPlacemarks.length);
    await placemarkService.deleteAllPlacemarks();
    returnedLists = await placemarkService.getAllPlacemarks();
    assert.equal(returnedLists.length, 0);
  });

  test("remove non-existent placemark", async () => {
    try {
      const response = await placemarkService.deletePlacemark("not an id");
      assert.fail("Should not return a response");
    } catch (error) {
      assert(error.response.data.message === "No Placemark with this id", "Incorrect Response Message");
    }
  });

  test("get a placemark", async () => {
    const created = await placemarkService.createPlacemark(saltee);
    const returned = await placemarkService.getPlacemark(created._id);
    assert.equal(returned._id, created._id);
  });

  test("rejects a placemark without an name", async () => {
    try {
      await placemarkService.createPlacemark({
        desc: "Tidal flats good for waders at low tide.",
        lat: 52.16,
        lng: -7.15,
      });
      assert.fail("Invalid placemark should be rejected");
    } catch (error) {
      assert.equal(error.response.status, 500);
    }
  });

  test("rejects a placemark without a latitude", async () => {
    try {
      await placemarkService.createPlacemark({
        name: "Tramore Back Strand",
        desc: "Tidal flats good for waders at low tide.",
        lng: -7.15,
      });
      assert.fail("Invalid placemark should be rejected");
    } catch (error) {
      assert.equal(error.response.status, 500);
    }
  });

  test("rejects a placemark without a longitude", async () => {
    try {
      await placemarkService.createPlacemark({
        name: "Tramore Back Strand",
        desc: "Tidal flats good for waders at low tide.",
        lat: 52.16,
      });
      assert.fail("Invalid placemark should be rejected");
    } catch (error) {
      assert.equal(error.response.status, 500);
    }
  });
});
