import { Op } from "sequelize";
import { Comment, Post, User } from "../models/index.js";

export const getAllComments = async (req, res, next) => {
  try {
    const comments = await Comment.findAll();
    return res.json({ comments });
  } catch (error) {
    console.log(error);
  }
};

export const CreateMultiComment = async (req, res, next) => {
  try {
    const { comments } = req.body;
    console.log(comments);

    if (!comments || !Array.isArray(comments) || comments.length === 0) {
      return res.status(400).json({ error: "comments must be of type Array" });
    }
    const createdComments = await Comment.bulkCreate(comments);
    res.status(201).json({
      message: "Comments Created successfuly",
      createdComments,
    });
  } catch (error) {
    console.log(error);
  }
};

export const UpdateCommentContent = async (req, res, next) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;
    if (!userId || !content) {
      return res.status(400).json({
        message: "UserId And Content are required",
      });
    }
    const comment = await Comment.findByPk(commentId);
    if (!comment) {
      return res.status(404).json({
        message: "Comment Not Found",
      });
    }
    if (comment.userId !== userId) {
      return res.status(403).json({
        message: "Not allowed",
      });
    }
    comment.content = content;
    await comment.save();
    res.status(200).json({
      message: "Comment Updated Successfuly",
      comment,
    });
  } catch (error) {
    console.log(error);
  }
};

export const findOrCreate = async (req, res, next) => {
  try {
    const { postId, userId, content } = req.body;
    if (!postId || !userId || !content) {
      return res.status(400).json({
        message: "postId, userId, content is Required",
      });
    }
    const [comment, created] = await Comment.findOrCreate({
      where: {
        postId,
        userId,
        content,
      },
      defaults: {
        postId,
        userId,
        content,
      },
    });
    res.status(created ? 201 : 200).json({
      message: `Comment ${created ? "Created successfuly" : "is already exists"} `,
      comment,
    });
  } catch (error) {
    console.log(error);
  }
};

export const SearchFromComments = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({
        error: "Search word is required",
      });
    }
    const comments = await Comment.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${q}%`,
        },
      },
    });
    res.status(200).json({
      count: comments.count,
      comments: comments.rows,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getLatestCommentsForPost = async (req, res, next) => {
  try {
    const { postId } = req.params;
    if (!postId) {
      return res.status(400).json({
        message: "postId is required",
      });
    }
    const comments = await Comment.findAll({
      where: {
        postId,
      },
      order: [["createdAt", "DESC"]],
      limit: 3,
    });
    res.status(200).json({
      count: comments.length,
      comments,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getCommentDetails = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        message: "id is required",
      });
    }
    const comment = await Comment.findByPk(id, {
      include: [{ model: User }, { model: Post }],
    });
    if (!comment) {
      return res.status(404).json({
        message: "comment Not Found",
      });
    }
    res.status(200).json(comment);
  } catch (error) {
    console.log(error);
  }
};
