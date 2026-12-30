<script lang="ts">
  import { goto } from "$app/navigation";
  import { loggedInUser } from "#lib/runes.svelte.js";
  import { onMount } from "svelte";

  onMount(() => {
    loggedInUser.email = "";
    loggedInUser.name = "";
    loggedInUser.token = "";
    loggedInUser._id = "";
    loggedInUser.role = "user";
    localStorage.removeItem("placemark-user");
    void goto("/");
  });
</script>
