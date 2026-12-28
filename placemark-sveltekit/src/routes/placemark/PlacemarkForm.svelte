<script lang="ts">
  import { loggedInUser } from "#lib/runes.svelte.js";
  import { placemarkService } from "#lib/services/placemark-service.js";
  import type { Category, Placemark } from "#lib/types/placemark-types.js";

  let { categoryList = [] }: { categoryList: Category[] } = $props();

  let name = $state("");
  let desc = $state("");
  let lat = $state(53.2734);
  let lng = $state(-7.7783);
  let categoryid = $state("");
  let message = $state("");

  async function addPlacemark() {
    if (!name || !lat || !lng || !categoryid) {
      message = "Please complete all required fields";
      return;
    }

    const placemark: Placemark = {
      name,
      desc,
      lat,
      lng,
      categoryid
    };

    const created = await placemarkService.addPlacemark(placemark, loggedInUser.token);

    message = created ? "Placemark added" : "Placemark could not be added";
  }
</script>

<div class="field">
  <label class="label" for="name">Name</label>
  <input bind:value={name} class="input" id="name" />

  <label class="label" for="desc">Description</label>
  <textarea bind:value={desc} class="textarea" id="desc"></textarea>

  <label class="label" for="lat">Latitude</label>
  <input bind:value={lat} class="input" id="lat" type="number" step="any" />

  <label class="label" for="lng">Longitude</label>
  <input bind:value={lng} class="input" id="lng" type="number" step="any" />

  <label class="label" for="category">Category</label>
  <div class="select">
    <select bind:value={categoryid} id="category">
      <option value="">Select a category</option>
      {#each categoryList as category (category._id)}
        <option value={category._id}>{category.title}</option>
      {/each}
    </select>
  </div>
</div>

<button onclick={addPlacemark} class="button is-success is-fullwidth"> Add Placemark </button>

{#if message}
  <p class="mt-3 has-text-centered">{message}</p>
{/if}
