import Mongoose from "mongoose";

const { Schema } = Mongoose;

const birdSchema = new Schema({
  name: String,
  colour: String,
  family: String,
  locationid: {
    type: Schema.Types.ObjectId,
    ref: "Location",
  },
});

export const Bird = Mongoose.model("Bird", birdSchema);