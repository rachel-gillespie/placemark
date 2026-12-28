<script lang="ts">
  import { page } from "$app/state";
  import Heading from "#lib/ui/Heading.svelte";

  let { children } = $props();
</script>

<div class="container">
  <Heading title={page.data.title ?? ""} />
  {@render children()}
</div>
