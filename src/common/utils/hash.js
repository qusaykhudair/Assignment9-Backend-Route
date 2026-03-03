import bcrypt from "bcrypt";

export const hashPassword = (password) =>
  bcrypt.hashSync(password, 8);

export const comparePassword = (password, hash) =>
  bcrypt.compareSync(password, hash);