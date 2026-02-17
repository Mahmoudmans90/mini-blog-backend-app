import { Sequelize } from "sequelize";
import { Comment, Post, User } from "../models/index.js";

export const CreatePostService = async (req, res, next) => {
  try {
    const { title, content, userId } = req.body;
    if (!title || !userId) {
      return res.status(400).json({
        error: "userId and Title is required",
      });
    }
    const user = User.findByPk(userId);
    if (!user) {
      return res.status(400).json({
        error: "not allwed",
      });
    }
    const post = new Post({ title, userId, content });
    await post.save();
    res.status(200).json({ post });
  } catch (error) {
    console.log(error);
  }
};

export const DeletePostService = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const { userId } = req.body;
    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }
    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({ error: "post Not Found" });
    }
    if (post.userId !== userId) {
      return res.status(403).json({ error: "Not Allowed" });
    }
    await post.destroy();
    res.status(200).json({ message: "Post Deleted successfuly " });
  } catch (error) {
    console.log(error);
  }
};

export const getPostsDetailsService = async (req, res, next) => {
  try {
    const posts = await Post.findAll({
      attributes: ["id", "title"],
      include: [
        { model: User, attributes: ["id", "name"] },
        { model: Comment, attributes: ["id", "content"] },
      ],
    });
    res.status(200).json({ posts });
  } catch (error) {
    console.log(error);
  }
};
export const getCommentsCountService = async (req, res, next) => {
  try {
    //post1 comments [coments , coment2]
    const posts = await Post.findAll({
      attributes: [
        "id",
        "title",
        [Sequelize.fn("COUNT", Sequelize.col("Comments.id")), "CommentCount"],
      ],
      include: [{ model: Comment, attributes: [] }],
      group: ["Post.id"],
    });
    res.status(200).json({
      posts,
    });
  } catch (error) {
    console.log(error);
  }
};
