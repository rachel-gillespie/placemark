import { userMemStore } from "./mem/user-mem-store.js";
import { locationsMemStore } from "./mem/locations-mem-store.js";
import { birdMemStore } from "./mem/bird-mem-store.js";
import { userJsonStore } from "./json/user-json-store.js";
import { locationJsonStore } from "./json/location-json-store.js";
import { birdJsonStore } from "./json/bird-json-store.js";
import { connectMongo } from "./mongo/connect.js";
import { userMongoStore } from "./mongo/user-mongo-store.js";
import { locationMongoStore } from "./mongo/location-mongo-store.js";
import { birdMongoStore } from "./mongo/bird-mongo-store.js";

export const db = {
  userStore: null,
  locationStore: null,
  birdStore: null,

  init(storeType) {
    switch (storeType) {
      case "json":
        this.userStore = userJsonStore;
        this.locationStore = locationJsonStore;
        this.birdStore = birdJsonStore;
        break;
      case "mongo":
        this.userStore = userMongoStore;
        this.locationStore = locationMongoStore;
        this.birdStore = birdMongoStore;
        connectMongo();
        break;
      default:
        this.userStore = userMemStore;
        this.locationStore = locationsMemStore;
        this.birdStore = birdMemStore;
    }
  },
};