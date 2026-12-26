<script lang="ts">
  import type { Snippet } from "svelte";
  import Message from "#lib/ui/Message.svelte";

  let {
    message,
    submitLabel,
    onSubmit,
    fields,
    footer
  }: {
    message: string;
    submitLabel: string;
    onSubmit: () => void;
    fields: Snippet;
    footer?: Snippet;
  } = $props();
</script>

<div class="box">
  {#if message}
    <Message {message} />
  {/if}

  {@render fields()}

  <button onclick={onSubmit} class="button is-success is-fullwidth">
    {submitLabel}
  </button>

  {#if footer}
    {@render footer()}
  {/if}
</div>
