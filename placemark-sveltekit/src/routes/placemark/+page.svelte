<script lang="ts">
  import { loggedInUser, subTitle } from "#lib/runes.svelte.js";
  import { placemarkService } from "#lib/services/placemark-service.js";
  import Card from "#lib/ui/Card.svelte";
  import { onMount } from "svelte";
  import AddPlacemarkForm from "./PlacemarkForm.svelte";
  import type { Category } from "#lib/types/placemark-types.js";
  import { goto } from "$app/navigation";

  subTitle.text = "Add a Placemark";
  let categoryList = $state<Category[]>([]);

  onMount(async () => {
    if (!loggedInUser.token) {
      await goto("/login");
      return;
    }

    categoryList = await placemarkService.getCategories(loggedInUser.token);
  });
</script>

<Card>
  <AddPlacemarkForm {categoryList} />
</Card>
