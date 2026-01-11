const mongoose = require('mongoose');
const taskRecordModel = require('./task_record.model')

const taskBookSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    task_book_name: {
        type: String,
        // unique : true,
        required: true
    },
    container_name: {
        type: String,
        required: true
    },
    description: {
        type: String,
    },
    tasksList: [taskRecordModel.schema]
}, { timestamps: true });

module.exports = mongoose.model('Task_book', taskBookSchema);