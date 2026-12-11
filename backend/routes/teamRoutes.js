const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

const {
    createTeam,
    getTeams,
    getMyInvitations,
    respondInvitation,
    getMyTeams
} = require("../controller/teamController");

router.post("/", authmiddleware, authorizedrole("admin"), createTeam);

router.get("/", authmiddleware, authorizedrole("admin"), getTeams);

router.get("/my-invitations", authmiddleware, getMyInvitations);

router.post("/:teamId/respond", authmiddleware, respondInvitation);

router.get("/my-teams", authmiddleware, getMyTeams);

module.exports = router;