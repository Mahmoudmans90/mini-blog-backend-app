import { Sequelize } from "sequelize";
const sequelize = new Sequelize("mini_blog_db", "root", "", {
  host: "localhost",
  dialect: "mysql",
});
export default sequelize;
