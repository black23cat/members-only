const { Router } = require('express');
const messageController = require('../controllers/messageController');

const messageRouter = Router();

messageRouter.get('/message/new', messageController.newMessageGet);
messageRouter.post('/message/new', messageController.newMessagePost);
messageRouter.post(
  '/message/:messageId/delete',
  messageController.deleteMessagePost
);

module.exports = messageRouter;
