import type { Bird, Category, Placemark } from "#lib/types/placemark-types.js";

export const currentUserPlacemarks = $state({
  placemarks: [] as Placemark[]
});
export const currentCategories = $state({
  categories: [] as Category[]
});
export const currentBirds = $state({
  birds: [] as Bird[]
});
export const subTitle = $state({ text: "" });
export const loggedInUser = $state({
  email: "",
  name: "",
  token: "",
  _id: "",
  role: "user" as "user" | "admin"
});
