const queries = require('../db/queries');
const { validationResult, matchedData } = require('express-validator');
const newMessageValidator =
  require('../validators/authValidator').newMessageValidation;

async function newMessageGet(req, res) {
  if (!req.user) {
    return res.redirect('/');
  }
  console.log(req.isAuthenticated());
  res.render('new-message-form', {
    title: 'New Message',
    isLogin: req.isAuthenticated(),
  });
}

async function handleNewMessagePost(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render('new-message-form', {
      title: 'New Message',
      errors: errors.array(),
    });
  }
  try {
    const { title, message } = matchedData(req);
    const userId = req.user.id;
    await queries.addNewMessage(title, message, userId);
    res.redirect('/');
  } catch (err) {
    return next(err);
  }
}

async function deleteMessagePost(req, res, next) {
  try {
    const { messageId } = req.params;
    await queries.deleteMessage(messageId);
    res.redirect('/');
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  newMessageGet,
  newMessagePost: [newMessageValidator, handleNewMessagePost],
  deleteMessagePost,
};
