const mongoose = require("mongoose");

const chatSchema = mongoose.Schema({
  users: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  messages: [
    {
      sender: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      text: String,
    },
  ],
});

module.exports = mongoose.model("Chat", chatSchema);
