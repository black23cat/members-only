const queries = require('../db/queries');
const bcrypt = require('bcryptjs');
const authValidator = require('../validators/authValidator');
const { validationResult, matchedData } = require('express-validator');

async function signUpGet(req, res) {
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
    const hashedPassword = await bcrypt.hash(password, 10);
    await queries.registerUser(
      firstname,
      lastname,
      email,
      username,
      hashedPassword
    );
    res.redirect('/');
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  signUpGet,
  signUpPost: [authValidator.userSignUpValidation, handleSignUp],
};
