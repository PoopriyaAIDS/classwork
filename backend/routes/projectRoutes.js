const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

const {
    createProject,
    getProjects,
    getMyProjects
} = require("../controller/projectController");

router.post("/", authmiddleware, authorizedrole("admin"), createProject);

router.get("/", authmiddleware, authorizedrole("admin"), getProjects);

router.get("/my-projects", authmiddleware, getMyProjects);

module.exports = router;