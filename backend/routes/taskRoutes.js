
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    createTask,
    getTasks,
    updateTask,
    deleteTask
} = require("../controller/taskController");

router.post("/", authmiddleware, createTask);

router.get("/", authmiddleware, getTasks);

router.put("/:taskId", authmiddleware, updateTask);

router.delete("/:taskId", authmiddleware, deleteTask);

module.exports = router;
