import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
  title: "Placemark Dashboard",
  counts: {}
});
