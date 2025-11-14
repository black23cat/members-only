const { Router } = require('express');
const logoutController = require('../controllers/logoutController');

const logoutRouter = Router();

logoutRouter.get('/log-out', logoutController.handleLogout);

module.exports = logoutRouter;
