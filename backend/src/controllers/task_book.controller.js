const TaskBookModel = require('../models/task_book.model');

async function getTaskBooks(req, res) {
    try {
        const { email, container_name } = req.query;
        if (!email) {
            return res.status(400).json({ message: 'Email Address Required' });
        }
        if (!container_name) {
            return res.status(400).json({ message: 'Container Name Required' });
        }

        const taskBooksList = await TaskBookModel.find({ email, container_name });
        // console.log(taskBooksList);
        const mappedTaskBooksList = taskBooksList.map((taskBook) => {
            return {
                task_book_name: taskBook.task_book_name,
                createdAt: taskBook.createdAt,
                description: taskBook.description
            }
        });
        return res.status(200).json(mappedTaskBooksList);
    } catch (error) {
        console.error("Error", error);
        return res.status(500).json({ message: error.message });
    }
}

async function addTaskBook(req, res) {
    try {
        const { email, container_name, task_book_name, description } = req.body;
        if (!email) {
            return res.status(400).json({ message: 'Email Address Required' });
        }
        if (!container_name) {
            return res.status(400).json({ message: 'Container Name Required' });
        }
        if (!task_book_name) {
            return res.status(400).json({ message: 'TaskBook Name Required' });
        }
        const existingTaskBook = await TaskBookModel.findOne({ email, container_name, task_book_name });
        console.log(existingTaskBook);
        if (existingTaskBook) {
            return res.status(400).json({ message: 'TaskBook Name Already exists' });
        }
        await TaskBookModel.create({
            email,
            container_name,
            task_book_name,
            description
        });
        return res.status(200).json({ message: `Taskbook - ${task_book_name} created successfully` });
    } catch (error) {
        console.error("Error", error);
        return res.status(500).json({ message: error.message });
    }
}

module.exports = { getTaskBooks, addTaskBook };