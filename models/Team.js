import mongoose from "mongoose";

const TeamSchema = new mongoose.Schema({
  name: String,
  members: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
});

export default mongoose.models.Team || mongoose.model("Team", TeamSchema);