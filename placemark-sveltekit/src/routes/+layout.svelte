<script lang="ts">
  let { children } = $props();
</script>

<div class="container">
  <div class="tabs notification is-primary">
    <ul>
      <li><a href="/">Start</a></li>
      <li><a href="/login">Login</a></li>
      <li><a href="/signup">Signup</a></li>
      <li><a href="/about">About</a></li>
    </ul>
  </div>
  {@render children()}
</div>
