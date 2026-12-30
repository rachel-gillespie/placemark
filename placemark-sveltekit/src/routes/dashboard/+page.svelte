<script lang="ts">
  import { onMount } from "svelte";
  import { placemarkService } from "#lib/services/placemark-service.js";
  import { loggedInUser } from "#lib/runes.svelte.js";
  import type { Placemark, Category, Bird } from "#lib/types/placemark-types.js";
  import { goto } from "$app/navigation";

  let placemarks = $state<Placemark[]>([]);
  let categories = $state<Category[]>([]);
  let birds = $state<Bird[]>([]);

  onMount(() => {
    if (!loggedInUser.token) {
      void goto("/login");
      return;
    }

    void loadDashboard();
  });

  async function loadDashboard() {
    placemarks = await placemarkService.getUserPlacemarks(loggedInUser.token);
    categories = await placemarkService.getCategories(loggedInUser.token);
    birds = await placemarkService.getBirds(loggedInUser.token);
  }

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

  <h2 class="title is-4 mt-5">My placemarks</h2>

  {#if placemarks.length === 0}
    <p>You haven’t added any placemarks yet.</p>
  {:else}
    <div class="columns is-multiline">
      {#each placemarks as placemark (placemark._id)}
        <div class="column is-one-third">
          <article class="box">
            <h3 class="title is-5">{placemark.name}</h3>
            <p>{placemark.desc}</p>
            <p>Latitude: {placemark.lat}, Longitude: {placemark.lng}</p>
          </article>
        </div>
      {/each}
    </div>
  {/if}

  {#if loggedInUser.role !== "admin"}
    <a class="button is-link" href="/placemark">Add a placemark</a>
  {/if}
</section>
