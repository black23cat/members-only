const queries = require('../db/queries');

async function indexGet(req, res, next) {
  try {
    let user;
    if (!req.user) {
      user = false;
    } else {
      user = req.user;
    }
    const messages = await queries.getAllMessages();
    res.render('index', { title: 'Odin Club', user: req.user, messages });
  } catch (err) {
    return next(err);
  }
}

module.exports = { indexGet };
