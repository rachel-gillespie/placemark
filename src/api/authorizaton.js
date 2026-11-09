import Boom from "@hapi/boom";

export function requireAdmin(request, h) {
  if (request.auth.credentials.role !== "admin") {
    return Boom.forbidden("Administrator access required");
  }

  return h.continue;
}