<script lang="ts">
  import { page } from "$app/state";
  import Heading from "#lib/ui/Heading.svelte";
  import { loggedInUser, sessionStatus } from "#lib/runes.svelte.js";
  import Menu from "#lib/ui/Menu.svelte";
  import type { LayoutProps } from "./$types";
  import { onMount } from "svelte";
  import { placemarkService } from "#lib/services/placemark-service.js";

  onMount(() => {
    void placemarkService
      .restoreSession()
      .catch((error: unknown) => {
        console.error("Could not restore session", error);
      })
      .finally(() => {
        sessionStatus.restored = true;
      });
  });

  let { children }: LayoutProps = $props();
</script>

<div class="container">
  <Heading title={page.data.title ?? ""} />
  {#if loggedInUser.token}
    <Menu />
  {/if}
  {@render children()}
</div>
