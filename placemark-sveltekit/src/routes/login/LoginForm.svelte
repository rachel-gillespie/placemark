<script lang="ts">
  import { loggedInUser } from "#lib/runes.svelte.ts";
  import { placemarkService } from "#lib/services/placemark-service.ts";
  import AuthForm from "#lib/ui/AuthForm.svelte";
  import UserCredentials from "#lib/ui/UserCredentials.svelte";
  import { goto } from "$app/navigation";

  let email = $state("");
  let password = $state("");
  let message = $state("");

  async function login() {
    if (!email || !password) {
      message = "Please enter an email address and password";
      return;
    }

    const session = await placemarkService.login(email, password);

    if (session) {
      loggedInUser.email = session.email;
      loggedInUser.name = session.name;
      loggedInUser.token = session.token;
      loggedInUser._id = session._id;
      loggedInUser.role = session.role;
      goto("/dashboard");
    } else {
      email = "";
      password = "";
      message = "Invalid Credentials";
    }
  }
</script>

<AuthForm {message} submitLabel="Log In" onSubmit={login}>
  {#snippet fields()}
    <UserCredentials bind:email bind:password />
  {/snippet}
</AuthForm>
