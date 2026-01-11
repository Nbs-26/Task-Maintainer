const express = require('express');
const router = express.Router();
const taskContainerController = require('../controllers/task_container.controller');

router.post('/addTaskContainer', taskContainerController.addTaskContainer);
router.get('/getTaskContainers', taskContainerController.getTaskContainers);

module.exports = router;