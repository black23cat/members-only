const { prisma } = require('./prisma.js');

async function getUsername(username) {
  const user = await prisma.users.findUnique({
    where: {
      username: username,
    },
  });
  return user;
}

async function getEmail(email) {
  const userEmail = await prisma.users.findUnique({
    where: { email: email },
  });
  return userEmail;
}

async function registerUser(firstname, lastname, email, username, password) {
  await prisma.users.create({
    data: {
      firstname,
      lastname,
      email,
      username,
      password,
    },
  });
}

async function findUser(username) {
  const user = await prisma.users.findUnique({ where: { username: username } });
  return user;
}

async function findUserById(userId) {
  const user = await prisma.users.findUnique({ where: { id: userId } });
  return user;
}

async function getAllMessages() {
  const messages = await prisma.messages.findMany({});
  return messages;
}

async function addNewMessage(title, message, userId) {
  await prisma.messages.create({
    data: {
      messageTitle: title,
      message: message,
      user: {
        connect: {
          id: Number(userId),
        },
      },
    },
  });
}

async function setMember(userId) {
  await prisma.users.update({
    where: {
      id: userId,
    },
    data: {
      ismember: true,
    },
  });
}

async function setAdmin(userId) {
  await prisma.users.update({
    where: {
      id: userId,
    },
    data: {
      ismember: true,
      isadmin: true,
    },
  });
}

async function deleteMessage(messageId) {
  await prisma.messages.delete({
    where: {
      id: Number(messageId),
    },
  });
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
