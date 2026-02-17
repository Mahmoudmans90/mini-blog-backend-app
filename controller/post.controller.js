import { Router } from "express";
import {
  CreatePostService,
  DeletePostService,
  getCommentsCountService,
  getPostsDetailsService,
} from "../services/post.service.js";

const PostRouter = Router();
PostRouter.post("", CreatePostService);
PostRouter.delete("/delete/:postId", DeletePostService);
PostRouter.get("/details", getPostsDetailsService);
PostRouter.get("/comment-count", getCommentsCountService);
export default PostRouter;
