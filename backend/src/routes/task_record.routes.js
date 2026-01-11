const express = require('express');
const router = express.Router();
const taskRecordController = require('../controllers/task_record.controller');

router.get('/getTaskRecords', taskRecordController.getTaskRecords);
router.post('/saveTaskRecords', taskRecordController.saveTaskRecords);

module.exports = router;