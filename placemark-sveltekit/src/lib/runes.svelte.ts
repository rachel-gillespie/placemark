import type { Bird, Category, Placemark, Session } from "#lib/types/placemark-types.js";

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
export const loggedInUser = $state<Session>({
  email: "",
  name: "",
  token: "",
  _id: "",
  role: "user"
});
export const sessionStatus = $state({ restored: false });
