<script lang="ts">
  let { title = "" }: { title?: string } = $props();
</script>

<section class="title p-3 is-flex">
  <div class="hero-body">
    <div class="container">
      <i class="fas fa-crow" style="font-size: 48px; color: rgb(35, 60, 29);" aria-hidden="true"
      ></i>
      <h1 class="ml-4 has-text-centered">{title}</h1>
    </div>
  </div>
</section>
