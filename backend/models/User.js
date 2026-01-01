import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  profilePic: String,
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  twoFactorEnabled: { type: Boolean, default: false },
  twoFactorSecret: String
});

export default mongoose.model("User", userSchema);
