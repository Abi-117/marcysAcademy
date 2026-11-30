
import mongoose, { Schema, Document } from "mongoose";

export interface IGoldenTalesDescription extends Document {
  image: string;
  heading: string;
  description1: string;
  description2: string;
  description3: string;
  buttonText: string;
  phone: string;
  isActive: boolean;
}

const GoldenTalesDescriptionSchema = new Schema<IGoldenTalesDescription>(
  {
    image: {
      type: String,
      default: "",
    },

    heading: {
      type: String,
      default: "Golden Tales – Story Academy",
    },

    description1: {
      type: String,
      default: "",
    },

    description2: {
      type: String,
      default: "",
    },

    description3: {
      type: String,
      default: "",
    },

    buttonText: {
      type: String,
      default: "Book Now",
    },

    phone: {
      type: String,
      default: "9840198348",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IGoldenTalesDescription>(
  "GoldenTalesDescription",
  GoldenTalesDescriptionSchema
);
