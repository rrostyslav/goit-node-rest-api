import User from "../models/User.js";

export const getUserByEmail = async (email) => {
  return await User.findOne({ where: { email } });
};

export const getUserById = async (id) => {
  return await User.findByPk(id);
};

export const createUser = async (payload) => {
  return await User.create(payload);
};

export const updateUserToken = async (id, token) => {
  const user = await User.findByPk(id);

  if (!user) {
    return null;
  }

  await user.update({ token });
  return user;
};

export const updateUserAvatar = async (id, avatarURL) => {
  const user = await User.findByPk(id);

  if (!user) {
    return null;
  }

  await user.update({ avatarURL });
  return user;
};
