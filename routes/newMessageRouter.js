const { Router } = require('express');
const newMessageController = require('../controllers/newMessageController');

const newMessageRouter = Router();

newMessageRouter.get('/new-message', newMessageController.newMessageGet);
newMessageRouter.post('/new-message', newMessageController.newMessagePost);

module.exports = newMessageRouter;
