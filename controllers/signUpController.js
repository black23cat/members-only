const queries = require('../lib/queries');
const hashPassword = require('../validators/passwordService').hashPassword;
const authValidator = require('../validators/authValidator');
const { validationResult, matchedData } = require('express-validator');

async function signUpGet(req, res) {
  if (req.user) {
    return res.redirect('/');
  }
  res.render('signup-form', { title: 'Sign Up' });
}

async function handleSignUp(req, res, next) {
  // Check errors value from sign up form
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res
      .status(400)
      .render('signup-form', { title: 'Sign Up', errors: errors.array() });
  }
  try {
    // if no errors from user input, register user to db
    const { firstname, lastname, email, username, password } = matchedData(req);
    const hashedPassword = await hashPassword(password);
    await queries.registerUser(
      firstname,
      lastname,
      email,
      username,
      hashedPassword
    );
    res.redirect('/log-in');
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  signUpGet,
  signUpPost: [authValidator.userSignUpValidation, handleSignUp],
};
