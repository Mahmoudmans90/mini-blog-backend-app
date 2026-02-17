import User from "./user.model.js";
import Comment from "./comments.model.js";
import Post from "./post.model.js";

// post ---->1user get all user->get
//user ----> many posts
User.hasMany(Post, { foreignKey: "userId" });
Post.belongsTo(User, { foreignKey: "userId" });

//post 1 ------> M coment
//comment 1 ------> 1 post

Comment.belongsTo(Post, { foreignKey: "postId" });
Post.hasMany(Comment, { foreignKey: "postId" });

///comment 1 -----------> 1 user
///user 1 -----------> M Comment

Comment.belongsTo(User, { foreignKey: "userId" });
User.hasMany(Comment, { foreignKey: "userId" });

export { User, Comment, Post };
