import {
  signupService,
  loginService,
  updateUserService,
  deleteUserService,
  getUserService
} from "./user.service.js";

/* Signup */
export const signup = async (req, res) => {
  try {
    const user = await signupService(req.body);
    res.status(201).json({message:"User added successfully"});
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/* Login */
export const login = async (req, res) => {
  try {
    const token = await loginService(req.body);
    res.status(200).json({message:"Login successfuly" , token });
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};

/* Update */
export const updateUser = async (req, res) => {
  try {
    const user = await updateUserService(req.userId, req.body);
    res.status(200).json({message:"User updated"});
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/* Delete */
export const deleteUser = async (req, res) => {
  const user = await deleteUserService(req.userId);
  res.status(201).json({message:"User Deleted"});
};

/* Get */
export const getUser = async (req, res) => {
  const user = await getUserService(req.userId);
  res.json(user);
};