import * as dotenv from "dotenv";
import Mongoose from "mongoose";
import * as mongooseSeeder from "mais-mongoose-seeder";
import { seedData } from "./seed-data.js";
import { hashPassword } from "../../utils/password.js";

const seedLib = mongooseSeeder.default;

async function seed() {
  const seeder = seedLib(Mongoose);
  const hashedSeedData = structuredClone(seedData);
  const hashedUserEntries = await Promise.all(
    Object.entries(hashedSeedData.users).map(async ([name, user]) => {
      if (name === "_model") {
        return [name, user];
      }

      return [
        name,
        {
          ...user,
          password: await hashPassword(user.password),
        },
      ];
    })
  );
  hashedSeedData.users = Object.fromEntries(hashedUserEntries);

  await seeder.seed(hashedSeedData, { dropDatabase: false, dropCollections: true });
  console.log("Mongo seed completed");
}

export function connectMongo() {
  dotenv.config();

  Mongoose.set("strictQuery", true);
  Mongoose.connect(process.env.db);
  const db = Mongoose.connection;

  db.on("error", (err) => {
    console.log(`database connection error: ${err}`);
  });

  db.on("disconnected", () => {
    console.log("database disconnected");
  });

  db.once("open", function () {
    console.log(`database connected to ${this.name} on ${this.host}`);
    seed();
  });
}
