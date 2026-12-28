<script lang="ts">
  import { page } from "$app/state";
  import Heading from "#lib/ui/Heading.svelte";
  import { loggedInUser } from "#lib/runes.svelte.js";
  import Menu from "#lib/ui/Menu.svelte";

  let { children } = $props();
</script>

<div class="container">
  <Heading title={page.data.title ?? ""} />
  {#if loggedInUser.token}
    <Menu />
  {/if}
  {@render children()}
</div>
