import sequelize from "./config/database.js";
import CommentRouter from "./controller/comments.controller.js";
import PostRouter from "./controller/post.controller.js";
import UserRouter from "./controller/user.controller.js";
import { Post, Comment, User } from "./models/index.js";

import e from "express";
const app = e();
app.use(e.json());
app.use("/users", UserRouter);
app.use("/posts", PostRouter);
app.use("/comments", CommentRouter);

const PORT = 3000;

app.listen(PORT, (err) => {
  err ? console.log(err) : console.log("server is running on", PORT);
});

sequelize.sync();
console.log("data Created");
