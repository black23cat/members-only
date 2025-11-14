const bcrypt = require('bcryptjs');

const salt = 10;
const hashPassword = async (password) => {
  const hashedPassword = await bcrypt.hash(password, salt);
  return hashedPassword;
};

const comparePassword = async (password, hash) => {
  const match = await bcrypt.compare(password, hash);
  return match;
};

module.exports = {
  hashPassword,
  comparePassword,
};
