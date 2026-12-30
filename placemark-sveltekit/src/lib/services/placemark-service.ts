import axios from "axios";
import type { Session, User, Placemark, Category, Bird } from "#lib/types/placemark-types.ts";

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
      console.log(error);
      return null;
    }
  },

  async getPlacemarks(token: string): Promise<Placemark[]> {
    try {
      axios.defaults.headers.common["Authorization"] = "Bearer " + token;
      const response = await axios.get(`${this.baseUrl}/api/placemarks`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      console.log(error);
      return [];
    }
  },

  async getUserPlacemarks(token: string): Promise<Placemark[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/api/placemarks/user`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      console.error("Could not load your placemarks", error);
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
      console.log(error);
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
      console.log(error);
      return [];
    }
  }
};
