import { userApi } from "./api/user-api.js";
import { placemarkApi } from "./api/placemark-api.js";
import { birdApi } from "./api/bird-api.js";
import { categoryApi } from "./api/category-api.js";

export const apiRoutes = [
  { method: "GET", path: "/api/users", config: userApi.find },
  { method: "POST", path: "/api/users", config: userApi.create },
  { method: "DELETE", path: "/api/users", config: userApi.deleteAll },
  { method: "GET", path: "/api/users/{id}", config: userApi.findOne },
  { method: "DELETE", path: "/api/users/{id}", config: userApi.deleteOne },

  { method: "GET", path: "/api/categories", config: categoryApi.find },
  { method: "POST", path: "/api/categories", config: categoryApi.create },
  { method: "DELETE", path: "/api/categories/{id}", config: categoryApi.deleteOne },

  { method: "POST", path: "/api/placemarks", config: placemarkApi.create },
  { method: "DELETE", path: "/api/placemarks", config: placemarkApi.deleteAll },
  { method: "GET", path: "/api/placemarks", config: placemarkApi.find },
  { method: "GET", path: "/api/placemarks/{id}", config: placemarkApi.findOne },
  { method: "DELETE", path: "/api/placemarks/{id}", config: placemarkApi.deleteOne },
  { method: "GET", path: "/api/placemarks/user", config: placemarkApi.findByUser },

  { method: "GET", path: "/api/birds", config: birdApi.find },
  { method: "GET", path: "/api/birds/{id}", config: birdApi.findOne },
  { method: "POST", path: "/api/placemarks/{id}/birds", config: birdApi.create },
  { method: "DELETE", path: "/api/birds", config: birdApi.deleteAll },
  { method: "DELETE", path: "/api/birds/{id}", config: birdApi.deleteOne },

  { method: "POST", path: "/api/users/authenticate", config: userApi.authenticate },
];
