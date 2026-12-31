<script lang="ts">
  import { loggedInUser, subTitle } from "#lib/runes.svelte.js";
  import Card from "#lib/ui/Card.svelte";
  import { onMount } from "svelte";
  import AddPlacemarkForm from "./PlacemarkForm.svelte";
  import { goto } from "$app/navigation";

  subTitle.text = "Add a Placemark";

  onMount(async () => {
    if (!loggedInUser.token) {
      await goto("/login");
      return;
    }
  });
</script>

<Card>
  <AddPlacemarkForm />
</Card>
