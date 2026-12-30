<script lang="ts">
  import { page } from "$app/state";
  import { browser } from "$app/env";
  import Heading from "#lib/ui/Heading.svelte";
  import { loggedInUser } from "#lib/runes.svelte.js";
  import Menu from "#lib/ui/Menu.svelte";

  if (browser) {
    const savedLoggedInUser = localStorage.getItem("placemark-user");
    if (savedLoggedInUser) {
      const session = JSON.parse(savedLoggedInUser);
      loggedInUser.email = session.email;
      loggedInUser.name = session.name;
      loggedInUser.token = session.token;
      loggedInUser._id = session._id;
      loggedInUser.role = session.role;
    }
  }

  let { children } = $props();
</script>

<div class="container">
  <Heading title={page.data.title ?? ""} />
  {#if loggedInUser.token}
    <Menu />
  {/if}
  {@render children()}
</div>
