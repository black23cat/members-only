const queries = require('../lib/queries');
const { validationResult, matchedData } = require('express-validator');
const secretKeysValidation =
  require('../validators/authValidator').secretKeysValidation;
require('dotenv').config();

function memberSubsGet(req, res) {
  if (!req.user) {
    return res.redirect('/');
  }
  res.render('member-subs-form', { title: 'Join VIP', user: req.user });
}

async function memberSubsPost(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render('member-subs-form', {
      title: 'Join VIP',
      user: req.user,
      errors: errors.array(),
    });
  }
  try {
    const { keys } = matchedData(req);
    const userId = req.user.id;
    if (keys === process.env.MEMBER_SECRET_KEYS) {
      await queries.setMember(userId);
    } else if (keys === process.env.ADMIN_SECRET_KEYS) {
      await queries.setAdmin(userId);
    }
    res.redirect('/');
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  memberSubsGet,
  memberSubsPost: [secretKeysValidation, memberSubsPost],
};
