import { Router } from "express";
import {
  CreateMultiComment,
  findOrCreate,
  getAllComments,
  getCommentDetails,
  getLatestCommentsForPost,
  SearchFromComments,
  UpdateCommentContent,
} from "../services/commments.service.js";

const CommentRouter = Router();

CommentRouter.get("/", getAllComments);
CommentRouter.post("/", CreateMultiComment);
CommentRouter.patch("/:commentId", UpdateCommentContent);
CommentRouter.post("/find-or-create", findOrCreate);
CommentRouter.get("/search", SearchFromComments);
CommentRouter.get("/newst/:postId", getLatestCommentsForPost);
CommentRouter.get("/details/:id", getCommentDetails);

export default CommentRouter;
