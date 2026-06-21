import mongoose from "mongoose";

const historicalPointSchema = new mongoose.Schema(
  {
    date: Date,
    price: Number
  },
  { _id: false }
);

const stockSchema = new mongoose.Schema(
  {
    symbol: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      index: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    sector: {
      type: String,
      default: "Technology"
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    open: Number,
    high: Number,
    low: Number,
    volume: Number,
    change: {
      type: Number,
      default: 0
    },
    changePercent: {
      type: Number,
      default: 0
    },
    description: {
      type: String,
      default: ""
    },
    discountNote: {
      type: String,
      default: ""
    },
    historicalData: [historicalPointSchema],
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

stockSchema.index({ name: "text", symbol: "text", sector: "text" });

export default mongoose.model("Stock", stockSchema);
