
const Task = require("../model/tasks");

// CREATE TASK
const createTask = async (req, res, next) => {
    try {
        const { title, description } = req.body;

        const task = await Task.create({
            title,
            description,
            userId: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// GET LOGGED-IN USER TASKS
const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find({
            userId: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE TASK
const updateTask = async (req, res, next) => {
    try {
        const { title, description, status } = req.body;

        const updatedTask = await Task.findOneAndUpdate(
            {
                _id: req.params.taskId,
                userId: req.user.id
            },
            {
                title,
                description,
                status
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found or access denied"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: updatedTask
        });

    } catch (error) {
        next(error);
    }
};


// DELETE TASK
const deleteTask = async (req, res, next) => {
    try {
        const deletedTask = await Task.findOneAndDelete({
            _id: req.params.taskId,
            userId: req.user.id
        });

        if (!deletedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found or access denied"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
};
