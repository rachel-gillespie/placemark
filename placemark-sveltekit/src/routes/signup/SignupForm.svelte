<script lang="ts">
  import { loggedInUser } from "#lib/runes.svelte.ts";
  import AuthForm from "#lib/ui/AuthForm.svelte";
  import UserDetails from "#lib/ui/UserDetails.svelte";
  import UserCredentials from "#lib/ui/UserCredentials.svelte";
  import { goto } from "$app/navigation";
  import { placemarkService } from "#lib/services/placemark-service.ts";

  let firstName = $state("");
  let lastName = $state("");
  let email = $state("");
  let password = $state("");
  let message = $state("");

  async function signup() {
    if (!firstName || !lastName || !email || !password) {
      message = "Please enter a first name, last name, email address and password";
      return;
    }

    const success = await placemarkService.signup({
      firstName,
      lastName,
      email,
      password
    });

    if (success) {
      loggedInUser.email = email;
      void goto("/login");
    } else {
      message = "Error trying to sign up";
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
