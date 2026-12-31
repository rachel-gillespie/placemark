<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    title = "",
    children
  }: {
    title?: string;
    children: Snippet;
  } = $props();
</script>

<div class="card mb-5">
  <header class="card-header">
    <p class="card-header-title">
      <span class="icon"></span><span>{title}</span>
    </p>
  </header>
  <div class="card-content">
    <div class="content">
      {@render children()}
    </div>
  </div>
</div>
