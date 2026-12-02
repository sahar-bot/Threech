import express from "express";
import PostApiController from "../../controllers/api/postApiController.js";

const postApiRouter = express.Router();

postApiRouter.get("/posts", PostApiController.getAll);
postApiRouter.post("/posts", PostApiController.create);
postApiRouter.delete("/posts/:id", PostApiController.remove);

export default postApiRouter;