const bcrypt = require('bcryptjs');

const salt = 10;
const hashPassword = async (password) => {
  const hashedPassword = await bcrypt.hash(password, salt);
  return hashedPassword;
};

const comparePassword = async (password) => {};

module.exports = {
  hashPassword,
  comparePassword,
};
