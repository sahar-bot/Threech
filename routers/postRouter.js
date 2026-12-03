import express from "express";
import PostController from "../controllers/postController.js";
import { verifyToken } from "../utils/authMiddleware.js";

const postRouter = express.Router();

// PASSPORT JS IS COMING
// postRouter.use(verifyToken);


postRouter.get("/", PostController.getAll);
postRouter.post("/", PostController.createPost);

// postRouter.post("/:id/delete", PostController.deletePost);


export default postRouter;