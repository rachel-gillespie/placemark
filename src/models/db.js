import { userMemStore } from "./mem/user-mem-store.js";
import { categoryMemStore } from "./mem/category-mem-store.js";
import { placemarksMemStore } from "./mem/placemarks-mem-store.js";
import { birdMemStore } from "./mem/bird-mem-store.js";
import { userJsonStore } from "./json/user-json-store.js";
import { categoryJsonStore } from "./json/category-json-store.js";
import { placemarkJsonStore } from "./json/placemark-json-store.js";
import { birdJsonStore } from "./json/bird-json-store.js";
import { connectMongo } from "./mongo/connect.js";
import { userMongoStore } from "./mongo/user-mongo-store.js";
import { categoryMongoStore } from "./mongo/category-mongo-store.js";
import { placemarkMongoStore } from "./mongo/placemark-mongo-store.js";
import { birdMongoStore } from "./mongo/bird-mongo-store.js";

export const db = {
  userStore: null,
  categoryStore: null,
  placemarkStore: null,
  birdStore: null,

  init(storeType) {
    switch (storeType) {
      case "json":
        this.userStore = userJsonStore;
        this.categoryStore = categoryJsonStore;
        this.placemarkStore = placemarkJsonStore;
        this.birdStore = birdJsonStore;
        break;
      case "mongo":
        this.userStore = userMongoStore;
        this.categoryStore = categoryMongoStore;
        this.placemarkStore = placemarkMongoStore;
        this.birdStore = birdMongoStore;
        connectMongo();
        break;
      default:
        this.userStore = userMemStore;
        this.categoryStore = categoryMemStore;
        this.placemarkStore = placemarksMemStore;
        this.birdStore = birdMemStore;
    }
  },
};
