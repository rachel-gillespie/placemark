import { assert } from "chai";
import { db } from "../../src/models/db.js";
import { testCategories, estuary } from "../fixtures.js";
import { assertSubset } from "../test-utils.js";

suite("Category Model tests", () => {
  setup(async () => {
    db.init("mongo");
    await db.categoryStore.deleteAllCategories();
    for (let i = 0; i < testCategories.length; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      testCategories[i] = await db.categoryStore.addCategory(testCategories[i]);
    }
  });

  test("create a category", async () => {
    const category = await db.categoryStore.addCategory(estuary);
    assertSubset(estuary, category);
    assert.isDefined(category._id);
  });

  test("get all categories", async () => {
    const categories = await db.categoryStore.getAllCategories();
    assert.equal(categories.length, testCategories.length);
  });

  test("get a category - success", async () => {
    const category = await db.categoryStore.getCategoryById(testCategories[0]._id);
    assert.deepEqual(testCategories[0], category);
  });

  test("delete one category - success", async () => {
    await db.categoryStore.deleteCategoryById(testCategories[0]._id);
    const categories = await db.categoryStore.getAllCategories();
    assert.equal(categories.length, testCategories.length - 1);
    assert.isNull(await db.categoryStore.getCategoryById(testCategories[0]._id));
  });

  test("delete all categories", async () => {
    await db.categoryStore.deleteAllCategories();
    const categories = await db.categoryStore.getAllCategories();
    assert.equal(categories.length, 0);
  });

  test("get a category - bad params", async () => {
    assert.isNull(await db.categoryStore.getCategoryById(""));
    assert.isNull(await db.categoryStore.getCategoryById());
  });

  test("delete one category - fail", async () => {
    await db.categoryStore.deleteCategoryById("bad-id");
    const categories = await db.categoryStore.getAllCategories();
    assert.equal(categories.length, testCategories.length);
  });
});
