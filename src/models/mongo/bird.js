import Mongoose from "mongoose";

const { Schema } = Mongoose;

const birdSchema = new Schema({
  name: String,
  colour: String,
  family: String,
  placemarkid: {
    type: Schema.Types.ObjectId,
    ref: "Placemark",
  },
});

export const Bird = Mongoose.model("Bird", birdSchema);