import { User } from "../models/index.js";

export const signUpservices = async (req, res, next) => {
  try {
    const { email, name, password } = req.body;
    const didEmailExists = await User.findOne({ where: { email } });
    if (didEmailExists) {
      return res.status(400).json({
        error: "This Email is already registerd",
      });
    }
    const user = User.build({ name, email, password });
    user.save();
    const userData = { ...user.dataValues, password: "***********" };

    res
      .status(201)
      .json({ user: userData, massege: "user Created succssfuly" });
  } catch (error) {
    console.log(error);
  }
};

export const UpdateOrCreateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { email, password, name } = req.body;
    let user = await User.findByPk(id);
    if (user) {
      user.name = name ?? user.name;
      user.email = email ?? user.email;
      user.password = password ?? user.password;
      await user.save({ validate: false });
      const userData = { ...user.dataValues, password: "***********" };
      return res.status(200).json({
        user: userData,
        message: "User Updated Successfuly",
      });
    } else {
      user = User.build({ id, name, email, password });
      await user.save();
      const userData = { ...user, password: "***********" };
      return res.status(201).json({
        user: userData,
        message: "User Created Successfuly",
      });
    }
  } catch (error) {
    console.log(error);
  }
};
//                emali = mahmoud@gmail,,cd's,
//www.facebook.com?key=value
export const findByEmail = async (req, res, next) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ massege: "email query is required " });
    }
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "email not found" });
    }
    const userData = { ...user.dataValues, password: "********" };
    res.status(200).json({
      user: userData,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id, {
      attributes: { exclude: ["password", "role"] },
    });
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    res.status(200).json({ message: "success", user });
  } catch (error) {
    console.log(error);
  }
};
