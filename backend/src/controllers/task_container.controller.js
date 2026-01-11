const task_container = require('../models/task_container.model');

async function addTaskContainer(req, res) {
    try {
        const { email, container_name } = req.body;
        if (!email) {
            return res.status(400).json({ message: "Email Address Required" });
        }
        if (!container_name) {
            return res.status(400).json({ message: "Container Name Required" });
        }
        // console.log(email)
        // console.log(container_name)
        const existingContainer = await task_container.findOne({ email, container_name });
        // console.log(existingContainer)
        if (existingContainer) {
            return res.status(400).json({ message: "Container Name Already exists" });
        }
        await task_container.create({
            email,
            container_name
        });
        return res.status(200).json({ message: `Task-Container - ${container_name} created successfully` });
    } catch (error) {
        console.error("Error", error);
        return res.status(500).json({ message: error.message });
    }
}

async function getTaskContainers(req, res) {
    try {
        const { email } = req.query;
        if (!email) {
            return res.status(400).json({ message: "Email Address required" });
        }
        const containersList = await task_container.find({ email });
        // console.log(containersList);
        const mappedContainers = containersList.map((container) => {
            return {
                container_name: container.container_name,
                createdAt: container.createdAt
            }
        })
        // console.log(mappedContainers);
        return res.status(200).json(mappedContainers);
    } catch (error) {
        console.error("Error", error);
        return res.status(500).json({ message: error.message });
    }
}

module.exports = { addTaskContainer, getTaskContainers };