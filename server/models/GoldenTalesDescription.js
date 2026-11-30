
import mongoose from "mongoose";

const GoldenTalesDescriptionSchema = new mongoose.Schema(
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

const GoldenTalesDescription = mongoose.model(
  "GoldenTalesDescription",
  GoldenTalesDescriptionSchema
);

export default GoldenTalesDescription;
