<script lang="ts">
  import { onMount } from "svelte";
  import { placemarkService } from "#lib/services/placemark-service.js";
  import { loggedInUser } from "#lib/runes.svelte.js";
  import type { Placemark, Category, Bird } from "#lib/types/placemark-types.js";

  let placemarks = $state<Placemark[]>([]);
  let categories = $state<Category[]>([]);
  let birds = $state<Bird[]>([]);

  onMount(async () => {
    placemarks = await placemarkService.getPlacemarks(loggedInUser.token);
    categories = await placemarkService.getCategories(loggedInUser.token);
    birds = await placemarkService.getBirds(loggedInUser.token);
  });

  const cards = $derived([
    { label: "Placemarks", count: placemarks.length },
    { label: "Categories", count: categories.length },
    { label: "Birds", count: birds.length }
  ]);
</script>

<section class="section">
  {#if loggedInUser.role === "admin"}
    <h2 class="title is-4">Admin dashboard</h2>
  {:else}
    <h2 class="title is-4">My dashboard</h2>
  {/if}

  <div class="columns is-multiline">
    {#each cards as card (card.label)}
      <div class="column is-one-third">
        <article class="box has-text-centered">
          <p class="heading">{card.label}</p>
          <p class="title is-2">{card.count}</p>
        </article>
      </div>
    {/each}
  </div>

  {#if loggedInUser.role !== "admin"}
    <a class="button is-link" href="/placemark">Add a placemark</a>
  {/if}
</section>
