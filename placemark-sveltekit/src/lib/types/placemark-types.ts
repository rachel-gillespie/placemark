export interface Session {
  name: string;
  email: string;
  role: "user" | "admin";
  _id: string;
  token: string;
}

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role?: "user" | "admin";
  _id?: string;
}

export interface Placemark {
  name: string;
  desc: string;
  lat: number;
  lng: number;
  img?: string;
  userid?: string;
  categoryid: string;
  birds?: Bird[];
  _id?: string;
}

export interface Category {
  title: string;
  _id?: string;
}

export interface Bird {
  name: string;
  colour: string;
  family: string;
  placemarkid?: string;
  _id?: string;
}
