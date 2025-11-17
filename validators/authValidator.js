const { body } = require('express-validator');
const queries = require('../db/queries');
require('dotenv').config();

const userSignUpValidation = [
  // Validate and sanitize user sign up forms
  body('firstname')
    .trim()
    .escape()
    .isString()
    .notEmpty()
    .withMessage('Firstname must not empty.')
    .isAlpha()
    .withMessage('Firstname must only contain letters.')
    .isLength({ min: 1, max: 50 })
    .withMessage('Firstname must be between 1 adn 50 characters.'),
  body('lastname')
    .trim()
    .escape()
    .isString()
    .notEmpty()
    .withMessage('Lastname must not empty.')
    .isAlpha()
    .withMessage('Lastname must only contain letters.')
    .isLength({ min: 1, max: 50 })
    .withMessage('Lastname must be between 1 adn 50 characters.'),
  body('email')
    .trim()
    .escape()
    .notEmpty()
    .withMessage('Email must be filled.')
    .normalizeEmail({ gmail_remove_dots: false })
    .isEmail()
    .withMessage('Please enter a valid email address')
    .custom(async (value) => {
      //Custom validators to check existing email
      const email = await queries.getEmail(value);
      if (email) {
        throw new Error(`Email '${value}' already in use.`);
      }
    }),
  ,
  body('username')
    .trim()
    .escape()
    .notEmpty()
    .withMessage('Username cannot be empty')
    .custom(async (value) => {
      // custom validators to check existing username
      const username = await queries.getUsername(value);
      if (username) {
        throw new Error(`Username '${value}' already in use.`);
      }
    }),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be 6 or more characters.')
    .matches(/^(?=.*[A-Z])(?=.*\d).{6,}$/) // Password regetx to match 1 uppercase letters and 1 number
    .withMessage(
      'Password must contain at least 1 Capital letters and 1 number.'
    ),
  body('passwordConfirm').custom((value, { req }) => {
    // Custom validators to match password and password confirmation
    const match = value === req.body.password;
    if (!match) {
      throw new Error('Password did not match.');
    }
    return match;
  }),
];

const newMessageValidation = [
  body('title')
    .trim()
    .notEmpty()
    .escape()
    .isLength({ min: 1, max: 50 })
    .withMessage('Title must be between 1-50 characters.'),
  body('message')
    .trim()
    .notEmpty()
    .escape()
    .isLength({ min: 1, max: 300 })
    .withMessage('Message must be between 1-300 characters.'),
];

const secretKeysValidation = [
  body('keys')
    .trim()
    .notEmpty()
    .escape()
    .isLength({ min: 1, max: 50 })
    .withMessage('Keys must be between 1-50 characters.')
    .custom((value) => {
      const memberKeys = process.env.MEMBER_SECRET_KEYS;
      const adminKeys = process.env.ADMIN_SECRET_KEYS;
      console.log(memberKeys === value, adminKeys === value);
      if (value === memberKeys || value === adminKeys) {
        return true;
      }
      throw new Error('Invalid Keys.');
    }),
];

module.exports = {
  userSignUpValidation,
  newMessageValidation,
  secretKeysValidation,
};
