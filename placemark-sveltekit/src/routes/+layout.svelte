<script lang="ts">
  import { page } from "$app/state";
  import { browser } from "$app/env";
  import Heading from "#lib/ui/Heading.svelte";
  import { loggedInUser } from "#lib/runes.svelte.js";
  import Menu from "#lib/ui/Menu.svelte";
  import type { Session } from "#lib/types/placemark-types.ts";
  import type { LayoutProps } from "./$types";

  function isSession(value: unknown): value is Session {
    return (
      typeof value === "object" &&
      value !== null &&
      "email" in value &&
      typeof value.email === "string" &&
      "name" in value &&
      typeof value.name === "string" &&
      "token" in value &&
      typeof value.token === "string" &&
      "_id" in value &&
      typeof value._id === "string" &&
      "role" in value &&
      (value.role === "user" || value.role === "admin")
    );
  }

  if (browser) {
    const savedLoggedInUser = localStorage.getItem("placemark-user");

    if (savedLoggedInUser) {
      try {
        const session: unknown = JSON.parse(savedLoggedInUser);

        if (isSession(session)) {
          loggedInUser.email = session.email;
          loggedInUser.name = session.name;
          loggedInUser.token = session.token;
          loggedInUser._id = session._id;
          loggedInUser.role = session.role;
        } else {
          console.error("Stored session has an invalid shape");
          localStorage.removeItem("placemark-user");
        }
      } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;

        console.error("Stored session is not valid JSON", error);
        localStorage.removeItem("placemark-user");
      }
    }
  }

  let { children }: LayoutProps = $props();
</script>

<div class="container">
  <Heading title={page.data.title ?? ""} />
  {#if loggedInUser.token}
    <Menu />
  {/if}
  {@render children()}
</div>
