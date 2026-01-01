import mongoose from "mongoose";

const postSchema = mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  text: String,
  image: String,
  comments: [{ user: String, text: String }]
});

export default mongoose.model("Post", postSchema);
