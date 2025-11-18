const pool = require('./pool');

async function getUsername(username) {
  const { rows } = await pool.query('SELECT * FROM users WHERE username = $1', [
    username,
  ]);
  return rows[0];
}

async function getEmail(email) {
  const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [
    email,
  ]);
  return rows[0];
}

async function registerUser(firstname, lastname, email, username, password) {
  await pool.query(
    'INSERT INTO users(firstname, lastname, email, username,  password, isMember, isAdmin) VALUES(($1),($2),($3),($4),($5),($6),($7))',
    [firstname, lastname, email, username, password, false, false]
  );
}

async function findUser(username) {
  const { rows } = await pool.query('SELECT * FROM users WHERE username = $1', [
    username,
  ]);
  return rows[0];
}

async function findUserById(userId) {
  const { rows } = await pool.query('SELECT * FROM users WHERE id = $1', [
    userId,
  ]);
  return rows[0];
}

async function getAllMessages() {
  const { rows } = await pool.query('SELECT * FROM messages');
  return rows;
}

async function addNewMessage(title, message, userId) {
  await pool.query(
    'INSERT INTO messages (message_title, message, user_id) VALUES ($1, $2, $3)',
    [title, message, userId]
  );
}

async function setMember(userId) {
  await pool.query('UPDATE users SET ismember = true WHERE id=$1', [userId]);
}

async function setAdmin(userId) {
  await pool.query(
    'UPDATE users SET ismember = true, isadmin = true WHERE id=$1',
    [userId]
  );
}

async function deleteMessage(messageId) {
  await pool.query('DELETE FROM messages WHERE id=$1', [messageId]);
}

module.exports = {
  getUsername,
  getEmail,
  registerUser,
  findUser,
  findUserById,
  getAllMessages,
  addNewMessage,
  deleteMessage,
  setAdmin,
  setMember,
};
