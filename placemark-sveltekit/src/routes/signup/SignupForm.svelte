<script lang="ts">
  import AuthForm from "#lib/ui/AuthForm.svelte";
  import UserDetails from "#lib/ui/UserDetails.svelte";
  import UserCredentials from "#lib/ui/UserCredentials.svelte";

  let firstName = $state("");
  let lastName = $state("");
  let email = $state("");
  let password = $state("");
  let message = $state("");

  async function signup() {
    if (firstName == "" || lastName == "" || email == "" || password == "") {
      message = "Please enter a first name, last name, email address and password";
    } else {
      message = "Error Trying to sign up";
    }
  }
</script>

<AuthForm {message} submitLabel="Sign Up" onSubmit={signup}>
  {#snippet fields()}
    <UserDetails bind:firstName bind:lastName />
    <UserCredentials bind:email bind:password />
  {/snippet}

  {#snippet footer()}
    <p class="has-text-centered">
      Already have an account? <a href="/login" data-cy="login-redirect">Login Here</a>
    </p>
  {/snippet}
</AuthForm>
