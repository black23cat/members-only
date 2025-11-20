async function errorGet(req, res, next) {
  res
    .status(404)
    .render('404', { title: '404 - Not Found', user: req.user || false });
}

module.exports = { errorGet };
