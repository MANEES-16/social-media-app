import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  createPost,
  getPosts,
  deletePost,
  commentPost
} from "../controllers/postController.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", protect, upload.single("image"), createPost);
router.get("/", protect, getPosts);
router.delete("/:id", protect, deletePost);
router.post("/:id/comment", protect, commentPost);

export default router;
