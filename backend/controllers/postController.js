import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  const post = await Post.create({
    user: req.user._id,
    text: req.body.text,
    image: req.file?.filename
  });
  res.json(post);
};

export const getPosts = async (req, res) => {
  const posts = await Post.find().populate("user", "name profilePic");
  res.json(posts);
};
