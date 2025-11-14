async function loginGet(req, res) {
  if (req.user) {
    return res.redirect('/');
  }

  const errors = req.session.messages;
  res.render('login-form', { title: 'Login', errors });
  req.session.messages = [];
}

module.exports = { loginGet };
