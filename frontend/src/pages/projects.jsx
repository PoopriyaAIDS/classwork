import { useState, useEffect } from "react";
import API from "../components/api";
import { FallingLeaves } from "falling-leaves/react";

function Projects() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [teamId, setTeamId] = useState("");

    const [teams, setTeams] = useState([]);
    const [projects, setProjects] = useState([]);

    const token = localStorage.getItem("token");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };


    // GET TEAMS
    const getTeams = async () => {
        try {
            const response = await API.get(
                "/api/teams",
                config
            );

            setTeams(response.data.data);

        } catch(error) {
            console.log(error.response?.data);
        }
    };


    // GET MY PROJECTS
    const getProjects = async () => {
        try {
            const response = await API.get(
                "/api/projects/my-projects",
                config
            );

            setProjects(response.data.data);

        } catch(error) {
            console.log(error.response?.data);
        }
    };


    useEffect(() => {
        getTeams();
        getProjects();
    }, []);


    // CREATE PROJECT
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post(
                "/api/projects",
                {
                    title,
                    description,
                    teamId
                },
                config
            );

            if (response.data.success === true) {

                alert("Project created successfully");

                setTitle("");
                setDescription("");
                setTeamId("");

                getProjects();
            }

        } catch(error) {
            console.log(error.response?.data);
            alert(
                error.response?.data?.message ||
                "Project creation failed"
            );
        }
    };


    return (
        <div className="project-page">

            <FallingLeaves
                fullScreen
                shapes={["maple"]}
            />

            <div className="project-container">

                <h2>Create Project</h2>

                <form onSubmit={handleSubmit}>

                    <div className="project-field">

                        <label>Enter Project Title:</label>

                        <input
                            type="text"
                            placeholder="Enter project title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />

                    </div>


                    <div className="project-field">

                        <label>Enter Project Description:</label>

                        <input
                            type="text"
                            placeholder="Enter project description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />

                    </div>


                    <div className="project-field">

                        <label>Select Team:</label>

                        <select
                            value={teamId}
                            onChange={(e) => setTeamId(e.target.value)}
                            required
                        >

                            <option value="">Select Team</option>

                            {teams.map((team) => (
                                <option key={team._id} value={team._id}>
                                    {team.teamName}
                                </option>
                            ))}

                        </select>

                    </div>


                    <button type="submit">
                        Create Project
                    </button>

                </form>


                {/* ASSIGNED PROJECTS */}

                <h2>My Assigned Projects</h2>

                {projects.length === 0 ? (

                    <p>No projects assigned to your teams</p>

                ) : (

                    projects.map((project) => (

                        <div className="team-card" key={project._id}>

                            <h3>{project.title}</h3>

                            <p>
                                <strong>Description:</strong>{" "}
                                {project.description}
                            </p>

                            <p>
                                <strong>Team Name:</strong>{" "}
                                {project.teamId?.teamName}
                            </p>

                            <p>
                                <strong>Team Lead:</strong>{" "}
                                {project.teamId?.teamLead?.name || "Not available"}
                            </p>

                            <p><strong>Team Members:</strong></p>

                            {project.teamId?.teamMembers?.map((member) => (
                                <p key={member._id}>
                                    {member.name}
                                </p>
                            ))}

                            <hr />

                        </div>

                    ))

                )}

            </div>

        </div>
    );
}

export default Projects;