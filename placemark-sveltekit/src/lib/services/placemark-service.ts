import axios from "axios";
import type { Session, User, Placemark, Category, Bird } from "#lib/types/placemark-types.ts";
import { browser } from "$app/env";
import { goto } from "$app/navigation";
import { loggedInUser } from "#lib/runes.svelte.js";

function handleUnauthorized(error: unknown): boolean {
  if (!browser || !axios.isAxiosError(error) || error.response?.status !== 401) {
    return false;
  }

  const hadSession = Boolean(loggedInUser.token);

  loggedInUser.email = "";
  loggedInUser.name = "";
  loggedInUser.token = "";
  loggedInUser._id = "";
  loggedInUser.role = "user";

  localStorage.removeItem("placemark-user");
  delete axios.defaults.headers.common["Authorization"];

  if (hadSession) {
    void goto("/");
  }

  return true;
}

export const placemarkService = {
  baseUrl: "http://localhost:3000",

  async signup(user: User): Promise<boolean> {
    try {
      const response = await axios.post(`${this.baseUrl}/api/users`, user);
      return response.status >= 200 && response.status < 300;
    } catch (error) {
      console.log(error);
      return false;
    }
  },

  async login(email: string, password: string): Promise<Session | null> {
    try {
      const response = await axios.post(`${this.baseUrl}/api/users/authenticate`, {
        email,
        password
      });

      if (response.data.success) {
        return {
          name: response.data.name,
          email,
          role: response.data.role,
          _id: response.data._id,
          token: response.data.token
        };
      }

      return null;
    } catch (error) {
      console.log(error);
      return null;
    }
  },

  async addPlacemark(placemark: Placemark, token: string): Promise<Placemark | null> {
    try {
      const response = await axios.post(`${this.baseUrl}/api/placemarks`, placemark, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      if (handleUnauthorized(error)) return [];
      console.error("Could not add placemark", error);
      return null;
    }
  },

  async getUserPlacemarks(token: string): Promise<Placemark[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/api/placemarks/user`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      if (handleUnauthorized(error)) return [];
      console.error("Could not get user placemarks", error);
      return [];
    }
  },

  async getCategories(token: string): Promise<Category[]> {
    try {
      axios.defaults.headers.common["Authorization"] = "Bearer " + token;
      const response = await axios.get(`${this.baseUrl}/api/categories`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      if (handleUnauthorized(error)) return [];
      console.error("Could not load categories", error);
      return [];
    }
  },

  async getBirds(token: string): Promise<Bird[]> {
    try {
      axios.defaults.headers.common["Authorization"] = "Bearer " + token;
      const response = await axios.get(`${this.baseUrl}/api/birds`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      if (handleUnauthorized(error)) return [];
      console.error("Could not load birds", error);
      return [];
    }
  }
};
