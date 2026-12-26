<script lang="ts">
  import AuthForm from "#lib/ui/AuthForm.svelte";
  import UserCredentials from "#lib/ui/UserCredentials.svelte";

  let email = $state("");
  let password = $state("");
  let message = $state("");

  async function login() {
    if (email == "" || password == "") {
      message = "Please enter an email address and password";
    } else {
      message = "Invalid Credentials";
    }
  }
</script>

<AuthForm {message} submitLabel="Log In" onSubmit={login}>
  {#snippet fields()}
    <UserCredentials bind:email bind:password />
  {/snippet}
</AuthForm>
