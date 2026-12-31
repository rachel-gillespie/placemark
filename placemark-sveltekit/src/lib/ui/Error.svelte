<script lang="ts">
  type ValidationError = { message: string };

  let { errors = [] }: { errors?: ValidationError[] } = $props();
</script>

{#if errors.length}
  <ul>
    {#each errors as error, i (i)}
      <li>{error.message}</li>
    {/each}
  </ul>
{/if}
