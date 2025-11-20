const { Router } = require('express');
const errorController = require('../controllers/errorController');

const errorRouter = Router();

errorRouter.get('/{*splat}', errorController.errorGet);

module.exports = errorRouter;
