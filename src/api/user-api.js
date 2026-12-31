import Boom from "@hapi/boom";
import { db } from "../models/db.js";
import { UserCredentialsSpec, UserSpec, PublicUserSpec, IdSpec, PublicUserArray, JwtAuth } from "../models/joi-schemas.js";
import { validationError } from "./logger.js";
import { createToken } from "./jwt-utils.js";
import { hashPassword, verifyPassword } from "../utils/password.js";

function toPublicUser(user) {
  return {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    role: user.role,
    _id: user._id,
    ...(user.__v !== undefined && { __v: user.__v }),
  };
}

export const userApi = {
  authenticate: {
    auth: false,
    handler: async function (request, h) {
      try {
        const user = await db.userStore.getUserByEmail(request.payload.email);
        if (!user) {
          return Boom.unauthorized("User not found");
        }
        if (!(await verifyPassword(request.payload.password, user.password))) {
          return Boom.unauthorized("Invalid password");
        }
        const token = createToken(user);
        return h
          .response({
            success: true,
            name: `${user.firstName} ${user.lastName}`,
            email: user.email,
            role: user.role,
            _id: user._id,
            token,
          })
          .code(201);
      } catch (err) {
        return Boom.serverUnavailable("Database Error");
      }
    },
    tags: ["api"],
    description: "Authenticate a User",
    notes: "If user has valid email/password, create and return a JWT token",
    validate: { payload: UserCredentialsSpec, failAction: validationError },
    response: { schema: JwtAuth, failAction: validationError },
  },

  find: {
    auth: {
      strategy: "jwt",
    },
    // pre: [{ method: requireAdmin }],
    handler: async function (request, h) {
      try {
        const users = await db.userStore.getAllUsers();
        return users.map(toPublicUser);
      } catch (err) {
        return Boom.serverUnavailable("Database Error");
      }
    },
    tags: ["api"],
    description: "Get all users",
    notes: "Returns details of all users",
    response: { schema: PublicUserArray, failAction: validationError },
  },

  findOne: {
    auth: {
      strategy: "jwt",
    },
    // pre: [{ method: requireAdmin }],
    handler: async function (request, h) {
      try {
        const user = await db.userStore.getUserById(request.params.id);
        if (!user) {
          return Boom.notFound("No User with this id");
        }
        return toPublicUser(user);
      } catch (err) {
        return Boom.serverUnavailable("No User with this id");
      }
    },
    tags: ["api"],
    description: "Get a specific user",
    notes: "Returns user details",
    validate: { params: { id: IdSpec }, failAction: validationError },
    response: { schema: PublicUserSpec, failAction: validationError },
  },

  create: {
    auth: false,
    handler: async function (request, h) {
      try {
        const newUser = {
          firstName: request.payload.firstName,
          lastName: request.payload.lastName,
          email: request.payload.email,
          password: await hashPassword(request.payload.password),
          role: "user",
        };
        const user = await db.userStore.addUser(newUser);

        if (user) {
          return h.response(toPublicUser(user)).code(201);
        }

        return Boom.badImplementation("error creating user");
      } catch (err) {
        return Boom.serverUnavailable("Database Error");
      }
    },
    tags: ["api"],
    description: "Create a User",
    notes: "Returns the newly created user",
    validate: { payload: UserSpec, failAction: validationError },
    response: { schema: PublicUserSpec, failAction: validationError },
  },

  deleteOne: {
    auth: {
      strategy: "jwt",
    },
    // pre: [{ method: requireAdmin }],
    handler: async function (request, h) {
      const user = await db.userStore.getUserById(request.params.id);
      if (!user) {
        return Boom.notFound("No User with this id");
      }
      await db.birdStore.deleteBirdsByUserId(user._id);
      await db.placemarkStore.deletePlacemarksByUserId(user._id);
      await db.userStore.deleteUserById(user._id);
      return h.response().code(204);
    },
    tags: ["api"],
    description: "Delete a specific user",
    notes: "Administrator-only user deletion",
    validate: { params: { id: IdSpec }, failAction: validationError },
  },

  deleteAll: {
    auth: {
      strategy: "jwt",
    },
    // pre: [{ method: requireAdmin }],
    handler: async function (request, h) {
      try {
        await db.userStore.deleteAll();
        return h.response().code(204);
      } catch (err) {
        return Boom.serverUnavailable("Database Error");
      }
    },
    tags: ["api"],
    description: "Delete all users",
    notes: "All users removed from Placemark",
  },
};
