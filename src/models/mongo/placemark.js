import Mongoose from "mongoose";

const { Schema } = Mongoose;

const placemarkSchema = new Schema({
  name: String,
  desc: String,
  lat: Number,
  lng: Number,
  img: String,
  userid: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  categoryid: {
    type: Schema.Types.ObjectId,
    ref: "Category",
  },
});

export const Placemark = Mongoose.model("Placemark", placemarkSchema);
