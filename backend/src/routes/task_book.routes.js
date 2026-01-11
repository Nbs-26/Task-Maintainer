const express = require('express');
const { getTaskBooks, addTaskBook } = require('../controllers/task_book.controller');
const router = express.Router();

router.get('/getTaskbooks', getTaskBooks);
router.post('/addTaskbook', addTaskBook);

module.exports = router;