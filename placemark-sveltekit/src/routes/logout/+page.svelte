<script lang="ts">
  import { goto } from "$app/navigation";
  import { onMount } from "svelte";
  import { placemarkService } from "#lib/services/placemark-service.js";

  onMount(() => {
    placemarkService.clearSession();
    void goto("/");
  });
</script>
