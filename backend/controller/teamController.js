const Team = require("../model/team");
const User = require("../model/user");


// CREATE TEAM
const createTeam = async(req, res, next) => {
    try {
        const { teamName, teamLead, teamMembers } = req.body;

        if (!teamName || !teamLead) {
            return res.status(400).json({
                success: false,
                message: "Team name and team lead are required"
            });
        }

        const members = teamMembers.filter(
            (id) => id !== teamLead
        );

        const allUsers = await User.find({
            _id: { $in: [teamLead, ...members] }
        });

        if (allUsers.length !== new Set([teamLead, ...members]).size) {
            return res.status(404).json({
                success: false,
                message: "One or more users not found"
            });
        }

        const teamInvitations = [];

        teamInvitations.push({
            user: teamLead,
            role: "teamLead",
            status: "pending"
        });

        members.forEach((member) => {
            teamInvitations.push({
                user: member,
                role: "teamMember",
                status: "pending"
            });
        });

        const team = await Team.create({
            teamName,
            teamLead: "",
            teamMembers: [],
            teamInvitations
        });

        res.status(201).json({
            success: true,
            message: "Team created and invitations sent",
            data: team
        });

    } catch(error) {
        next(error);
    }
};


// GET ALL TEAMS - ADMIN
const getTeams = async(req, res, next) => {
    try {
        const teams = await Team.find();

        const allIds = [];

        teams.forEach((team) => {
            if (team.teamLead) {
                allIds.push(team.teamLead);
            }

            team.teamMembers.forEach((id) => {
                allIds.push(id);
            });
        });

        const users = await User.find({
            _id: { $in: allIds }
        }).select("-password");

        const userMap = {};

        users.forEach((user) => {
            userMap[user._id.toString()] = user;
        });

        const teamData = teams.map((team) => ({
            ...team.toObject(),

            teamLead: userMap[team.teamLead] || null,

            teamMembers: team.teamMembers.map(
                (id) => userMap[id]
            ).filter(Boolean)
        }));

        res.status(200).json({
            success: true,
            message: "Teams fetched successfully",
            data: teamData
        });

    } catch(error) {
        next(error);
    }
};



// GET MY INVITATIONS
const getMyInvitations = async(req, res, next) => {
    try {
        const userId = String(req.user.id);

        const teams = await Team.find({
            "teamInvitations.user": userId
        });

        const invitations = [];

        for (const team of teams) {

            const invitation = team.teamInvitations.find(
                (item) => String(item.user) === userId
            );

            if (invitation && invitation.status === "pending") {
                invitations.push({
                    teamId: team._id,
                    teamName: team.teamName,
                    role: invitation.role,
                    status: invitation.status
                });
            }
        }

        res.status(200).json({
            success: true,
            message: "Invitations fetched successfully",
            data: invitations
        });

    } catch(error) {
        next(error);
    }
};
// ACCEPT OR REJECT INVITATION
const respondInvitation = async(req, res, next) => {
    try {
        const { status } = req.body;
        const { teamId } = req.params;

        if (!["accepted", "rejected"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid invitation status"
            });
        }

        const team = await Team.findById(teamId);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        const userId = String(req.user.id);

const invitation = team.teamInvitations.find(
    (item) => String(item.user) === userId
);

        if (!invitation) {
            return res.status(404).json({
                success: false,
                message: "Invitation not found"
            });
        }

        if (invitation.status !== "pending") {
            return res.status(400).json({
                success: false,
                message: "Invitation already responded"
            });
        }

        invitation.status = status;

        if (status === "accepted") {

            if (invitation.role === "teamLead") {
                team.teamLead = req.user.id;
            }

            if (invitation.role === "teamMember") {
                if (!team.teamMembers.includes(req.user.id)) {
                    team.teamMembers.push(req.user.id);
                }
            }
        }

        await team.save();

        res.status(200).json({
            success: true,
            message: `Invitation ${status} successfully`,
            data: team
        });

    } catch(error) {
        next(error);
    }
};


// GET MY TEAMS
const getMyTeams = async(req, res, next) => {
    try {
        const teams = await Team.find({
            $or: [
                { teamLead: req.user.id },
                { teamMembers: req.user.id }
            ]
        });

        res.status(200).json({
            success: true,
            message: "My teams fetched successfully",
            data: teams
        });

    } catch(error) {
        next(error);
    }
};


module.exports = {
    createTeam,
    getTeams,
    getMyInvitations,
    respondInvitation,
    getMyTeams
};