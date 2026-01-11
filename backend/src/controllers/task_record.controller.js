// getTaskRecords
// params : email,container,taskbook
// output : [taskRecords]

// saveTaskRecords
// post-body : {
//     email,
//     container,
//     taskbook,
//     [{task-records-json}]
// }
// save taskbook with new taskRecords
// Output : Tasks Saved successfully

const TaskRecordModel = require('../models/task_record.model');
const TaskBookModel = require('../models/task_book.model');

async function getTaskRecords(req, res) {
    console.log(req.query);
    const { email, container_name, task_book_name } = req.query;
    if (!email) {
        return res.status(400).json({ message: 'Email Address Required' });
    }
    if (!container_name) {
        return res.status(400).json({ message: 'Container Name Required' });
    }
    if (!task_book_name) {
        return res.status(400).json({ message: 'Task-Book Name Required' });
    }

    try {
        const selectedTaskBook = await TaskBookModel.findOne({ email, container_name, task_book_name });
        const taskRecordsList = selectedTaskBook.tasksList;
        console.log(taskRecordsList);
        return res.status(200).json(taskRecordsList);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }

}

async function saveTaskRecords(req, res) {
    try {
        const { email, container_name, task_book_name, taskRecordsList } = req.body;
        console.log(taskRecordsList)
        if (!email) {
            return res.status(400).json({ message: 'Email Address Required' });
        }
        if (!container_name) {
            return res.status(400).json({ message: 'Container Name Required' });
        }
        if (!task_book_name) {
            return res.status(400).json({ message: 'Task-Book Name Required' });
        }
        await TaskBookModel.updateOne(
            { task_book_name: task_book_name },
            { $set: { tasksList: taskRecordsList } }
        );
        return res.status(200).json({ message: 'Task Records saved successfully' })
    } catch (error) {
        console.error("Error", error);
        return res.status(500).json({ message: error.message });
    }
}
module.exports = { getTaskRecords, saveTaskRecords };