const mongoose = require("mongoose");

const taskContainerSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    container_name: {
        type: String,
        required: true,
    }
},
    { timestamps: true }
);

module.exports = mongoose.model('Task_Container', taskContainerSchema);