const { Router } = require('express');
const loginController = require('../controllers/loginController');
const passport = require('passport');

const loginRouter = Router();

loginRouter.get('/log-in', loginController.loginGet);
loginRouter.post(
  '/log-in',
  passport.authenticate('local', {
    successRedirect: '/',
    failureRedirect: '/log-in',
    failureMessage: true,
  })
);

module.exports = loginRouter;
