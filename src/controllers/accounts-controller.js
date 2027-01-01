import { db } from "../models/db.js";
import { UserSpec, UserCredentialsSpec, UserSettingsSpec } from "../models/joi-schemas.js";
import { hashPassword, verifyPassword } from "../utils/password.js";

export const accountsController = {
  index: {
    auth: false,
    handler: function (request, h) {
      return h.view("main", { title: "Welcome to Placemarks" });
    },
  },
  showSignup: {
    auth: false,
    handler: function (request, h) {
      return h.view("signup-view", { title: "Sign up for Placemarks" });
    },
  },
  signup: {
    auth: false,
    validate: {
      payload: UserSpec,
      options: { abortEarly: false },
      failAction: function (request, h, error) {
        return h.view("signup-view", { title: "Sign up error", errors: error.details }).takeover().code(400);
      },
    },
    handler: async function (request, h) {
      const user = {
        ...request.payload,
        password: await hashPassword(request.payload.password),
      };
      await db.userStore.addUser(user);
      return h.redirect("/");
    },
  },
  showLogin: {
    auth: false,
    handler: function (request, h) {
      return h.view("login-view", { title: "Login to Placemarks" });
    },
  },
  login: {
    auth: false,
    validate: {
      payload: UserCredentialsSpec,
      options: { abortEarly: false },
      failAction: function (request, h, error) {
        return h.view("login-view", { title: "Log in error", errors: error.details }).takeover().code(400);
      },
    },
    handler: async function (request, h) {
      const { email, password } = request.payload;
      const user = await db.userStore.getUserByEmail(email);
      if (!user || !(await verifyPassword(password, user.password))) {
        return h.redirect("/");
      }
      request.cookieAuth.set({ id: user._id });
      return h.redirect("/dashboard");
    },
  },
  logout: {
    handler: function (request, h) {
      request.cookieAuth.clear();
      return h.redirect("/");
    },
  },
  showSettings: {
    handler: function (request, h) {
      return h.view("settings", {
        title: "Account settings",
        user: request.auth.credentials,
      });
    },
  },
  updateSettings: {
    validate: {
      payload: UserSettingsSpec,
      options: { abortEarly: false },
      failAction: function (request, h, error) {
        return h
          .view("settings", {
            title: "Settings error",
            user: {
              ...request.auth.credentials,
              firstName: request.payload.firstName,
              lastName: request.payload.lastName,
              email: request.payload.email,
            },
            errors: error.details,
          })
          .takeover()
          .code(400);
      },
    },
    handler: async function (request, h) {
      const loggedInUser = request.auth.credentials;
      const updatedUser = {
        firstName: request.payload.firstName,
        lastName: request.payload.lastName,
        email: request.payload.email,
      };
      if (request.payload.password) {
        updatedUser.password = await hashPassword(request.payload.password);
      }
      await db.userStore.updateUser(loggedInUser, updatedUser);
      return h.redirect("/settings");
    },
  },
  deleteAccount: {
    handler: async function (request, h) {
      const loggedInUser = request.auth.credentials;
      await db.birdStore.deleteBirdsByUserId(loggedInUser._id);
      await db.placemarkStore.deletePlacemarksByUserId(loggedInUser._id);
      await db.userStore.deleteUserById(loggedInUser._id);
      request.cookieAuth.clear();
      return h.redirect("/");
    },
  },
  deleteUser: {
    handler: async function (request, h) {
      const loggedInUser = request.auth.credentials;
      if (loggedInUser.role !== "admin") {
        return h.response("Forbidden").code(403);
      }
      const user = await db.userStore.getUserById(request.params.id);
      if (!user) {
        return h.response("User not found").code(404);
      }
      if (String(user._id) === String(loggedInUser._id)) {
        return h.response("You cannot delete your own admin account").code(400);
      }
      await db.birdStore.deleteBirdsByUserId(user._id);
      await db.placemarkStore.deletePlacemarksByUserId(user._id);
      await db.userStore.deleteUserById(user._id);
      return h.redirect("/dashboard");
    },
  },

  async validate(request, session) {
    const user = await db.userStore.getUserById(session.id);
    if (!user) {
      return { isValid: false };
    }
    return { isValid: true, credentials: user };
  },
};
