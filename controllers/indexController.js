const queries = require('../lib/queries');

async function indexGet(req, res, next) {
  try {
    const messages = await queries.getAllMessages();
    res.render('index', {
      title: 'Odin Club',
      user: req.user || false,
      messages,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { indexGet };
