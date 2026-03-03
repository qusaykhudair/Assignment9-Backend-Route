import User from "../../DB/model/user.model.js";
import jwt from "jsonwebtoken";
import { hashPassword, comparePassword } from "../../common/utils/hash.js";
import { encrypt } from "../../common/utils/encrypt.js";

/* Signup */
export const signupService = async (data) => {
  const { name, email, password, phone, age } = data;

  if (await User.findOne({ email })) {
    throw new Error("Email already exists");
  }

  return User.create({
    name,
    email,
    password: hashPassword(password),
    phone: encrypt(phone),
    age
  });
};


// login
export const loginService = async ({ email, password }) => {
  const user = await User.findOne({ email });

  if (!user || !comparePassword(password, user.password)) {
    throw new Error("Invalid credentials");
  }


  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
  }


  const token = jwt.sign(
    { userId: user._id },          // payload
    process.env.JWT_SECRET,        // secret
    { expiresIn: "1h" }            // options
  );

  return token;
};

/* Update */
export const updateUserService = async (userId, data) => {


  if (data.email) {
    if (await User.findOne({ email: data.email })) {
      throw new Error("Email already exists");
    }
  }
  else if (await User.findOne({ email: data.email , name:data.name , age:data.age})){
     throw new Error("User Not found");
  }

  return User.findByIdAndUpdate(userId, data, { new: true });
};

/* Delete */
export const deleteUserService = (userId) => {
  return User.findByIdAndDelete(userId);
};

/* Get */
export const getUserService = (userId) => {
  return User.findById(userId);
};