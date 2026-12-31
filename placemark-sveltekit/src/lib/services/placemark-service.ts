import axios from "axios";
import type { Session, User, Placemark, Category, Bird } from "#lib/types/placemark-types.ts";
import { browser } from "$app/env";
import { goto } from "$app/navigation";
import {
  loggedInUser,
  currentUserPlacemarks,
  currentCategories,
  currentBirds
} from "#lib/runes.svelte.js";

interface AuthenticateResponse {
  success: boolean;
  name: string;
  email: string;
  role: "user" | "admin";
  token: string;
  _id: string;
}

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

  async refreshDashboardInfo(): Promise<void> {
    if (!loggedInUser.token) return;

    currentUserPlacemarks.placemarks = await this.getUserPlacemarks(loggedInUser.token);
    currentCategories.categories = await this.getCategories(loggedInUser.token);
    currentBirds.birds = await this.getBirds(loggedInUser.token);
  },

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
      const response = await axios.post<AuthenticateResponse>(
        `${this.baseUrl}/api/users/authenticate`,
        { email, password }
      );
      if (response.data.success) {
        axios.defaults.headers.common["Authorization"] = "Bearer " + response.data.token;
        const session: Session = {
          name: response.data.name,
          email: response.data.email,
          role: response.data.role,
          token: response.data.token,
          _id: response.data._id
        };
        loggedInUser.email = email;
        loggedInUser.name = session.name;
        loggedInUser.token = session.token;
        loggedInUser._id = session._id;
        loggedInUser.role = session.role;
        localStorage.setItem(
          "placemark-user",
          JSON.stringify({
            email: loggedInUser.email,
            name: loggedInUser.name,
            token: loggedInUser.token,
            _id: loggedInUser._id,
            role: loggedInUser.role
          })
        );
        await this.refreshDashboardInfo();
        return session;
      }
      return null;
    } catch (error) {
      console.log(error);
      return null;
    }
  },

  async addPlacemark(placemark: Placemark, token: string): Promise<Placemark | null> {
    try {
      const response = await axios.post<Placemark>(`${this.baseUrl}/api/placemarks`, placemark, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      await this.refreshDashboardInfo();
      return response.data;
    } catch (error) {
      if (handleUnauthorized(error)) return null;
      console.error("Could not add placemark", error);
      return null;
    }
  },

  async getUserPlacemarks(token: string): Promise<Placemark[]> {
    try {
      const response = await axios.get<Placemark[]>(`${this.baseUrl}/api/placemarks/user`, {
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
      const response = await axios.get<Category[]>(`${this.baseUrl}/api/categories`, {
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
      const response = await axios.get<Bird[]>(`${this.baseUrl}/api/birds`, {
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
