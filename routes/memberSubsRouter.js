const { Router } = require('express');
const memberSubsController = require('../controllers/memberSubsController');

const memberSubsRouter = Router();

memberSubsRouter.get('/member-subs', memberSubsController.memberSubsGet);
memberSubsRouter.post('/member-subs', memberSubsController.memberSubsPost);

module.exports = memberSubsRouter;
