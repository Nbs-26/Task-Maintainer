const mongoose = require('mongoose');

const taskRecordSchema = new mongoose.Schema({
    id: {
        type: String
    },
    task: {
        type: String
    },
    ETA: {
        type: Date
    },
    assignor: {
        type: String
    },
    assignor_status: {
        type: String
    },
    assignee: {
        type: String
    },
    assignee_status: {
        type: String
    },
    comments: {
        type: String
    }
});

module.exports = mongoose.model('Task_Record', taskRecordSchema);