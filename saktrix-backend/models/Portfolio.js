import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema({
  projectName: String,
  image: String,
  category: String,
  description: String,
  liveLink: String,
});

export default mongoose.model("Portfolio", portfolioSchema);