const Project = require("../model/project");
const Team = require("../model/team");
const User = require("../model/user");


// CREATE PROJECT
const createProject = async(req, res, next) => {
    try {
        const { title, description, teamId } = req.body;

        const team = await Team.findById(teamId);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        if (!team.teamLead) {
            return res.status(400).json({
                success: false,
                message: "Team lead has not accepted the invitation yet"
            });
        }

        const project = await Project.create({
            title,
            description,
            teamId
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });

    } catch(error) {
        next(error);
    }
};


// GET PROJECTS - ADMIN
const getProjects = async(req, res, next) => {
    try {
        const projects = await Project.find()
            .populate("teamId", "teamName teamLead teamMembers");

        const allIds = [];

        projects.forEach((project) => {
            if (project.teamId) {
                if (project.teamId.teamLead) {
                    allIds.push(project.teamId.teamLead);
                }

                project.teamId.teamMembers.forEach((id) => {
                    allIds.push(id);
                });
            }
        });

        const users = await User.find({
            _id: { $in: allIds }
        }).select("-password");

        const userMap = {};

        users.forEach((user) => {
            userMap[user._id.toString()] = user;
        });

        const projectData = projects.map((project) => {
            const data = project.toObject();

            if (data.teamId) {
                data.teamId.teamLead =
                    userMap[data.teamId.teamLead] || null;

                data.teamId.teamMembers =
                    data.teamId.teamMembers.map(
                        (id) => userMap[id]
                    ).filter(Boolean);
            }

            return data;
        });

        res.status(200).json({
            success: true,
            message: "Projects fetched successfully",
            data: projectData
        });

    } catch(error) {
        next(error);
    }
};


// GET PROJECTS FOR ACCEPTED TEAM MEMBERS
const getMyProjects = async(req, res, next) => {
    try {
        const teams = await Team.find({
            $or: [
                { teamLead: req.user.id },
                { teamMembers: req.user.id }
            ]
        });

        const teamIds = teams.map((team) => team._id);

        const projects = await Project.find({
            teamId: { $in: teamIds }
        }).populate("teamId", "teamName teamLead teamMembers");

        const allIds = [];

        projects.forEach((project) => {
            if (project.teamId) {
                if (project.teamId.teamLead) {
                    allIds.push(project.teamId.teamLead);
                }

                project.teamId.teamMembers.forEach((id) => {
                    allIds.push(id);
                });
            }
        });

        const users = await User.find({
            _id: { $in: allIds }
        }).select("-password");

        const userMap = {};

        users.forEach((user) => {
            userMap[user._id.toString()] = user;
        });

        const projectData = projects.map((project) => {
            const data = project.toObject();

            if (data.teamId) {
                data.teamId.teamLead =
                    userMap[data.teamId.teamLead] || null;

                data.teamId.teamMembers =
                    data.teamId.teamMembers.map(
                        (id) => userMap[id]
                    ).filter(Boolean);
            }

            return data;
        });

        res.status(200).json({
            success: true,
            message: "My projects fetched successfully",
            data: projectData
        });

    } catch(error) {
        next(error);
    }
};


module.exports = {
    createProject,
    getProjects,
    getMyProjects
};