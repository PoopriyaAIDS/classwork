import { useState, useEffect } from "react";
import API from "../components/api";

function Team() {

    const [teams, setTeams] = useState([]);
    const [users, setUsers] = useState([]);
    const [invitations, setInvitations] = useState([]);

    const [formData, setFormData] = useState({
        teamName: "",
        teamLead: "",
        teamMembers: []
    });

    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };


    // GET USERS
    const getUsers = async () => {
        try {
            const response = await API.get(
                "/api/users/getusers",
                config
            );

            setUsers(response.data.data);

        } catch(error) {
            console.log(error.response?.data);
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


    // GET INVITATIONS
    const getInvitations = async () => {
        try {
            const response = await API.get(
                "/api/teams/my-invitations",
                config
            );

            setInvitations(response.data.data);

        } catch(error) {
            console.log(error.response?.data);
        }
    };


    useEffect(() => {
        getUsers();
        getTeams();
        getInvitations();
    }, []);


    // HANDLE INPUT
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };


    // HANDLE MEMBERS
    const handleMembers = (e) => {
        const memberId = e.target.value;

        if (e.target.checked) {
            setFormData({
                ...formData,
                teamMembers: [
                    ...formData.teamMembers,
                    memberId
                ]
            });

        } else {
            setFormData({
                ...formData,
                teamMembers: formData.teamMembers.filter(
                    (id) => id !== memberId
                )
            });
        }
    };


    // CREATE TEAM
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post(
                "/api/teams",
                formData,
                config
            );

            alert("Team created and invitations sent");

            setFormData({
                teamName: "",
                teamLead: "",
                teamMembers: []
            });

            setError("");

            getTeams();

        } catch(error) {
            console.log(error.response?.data);
            setError("Unable to create team");
        }
    };


    // ACCEPT OR REJECT
    const handleInvitation = async (teamId, status) => {
        try {
            await API.post(
                `/api/teams/${teamId}/respond`,
                { status },
                config
            );

            alert(`Invitation ${status}`);

            getInvitations();
            getTeams();

        } catch(error) {
            console.log(error.response?.data);
            alert("Unable to respond to invitation");
        }
    };


    return (
        <div className="team-page">

            <h2>Team Management</h2>

            {error && <p>{error}</p>}


            {/* CREATE TEAM */}

            <form className="team-form" onSubmit={handleSubmit}>

                <h3>Create Team</h3>

                <label>Team Name</label>

                <input
                    type="text"
                    name="teamName"
                    placeholder="Enter team name"
                    value={formData.teamName}
                    onChange={handleChange}
                    required
                />

                <label>Select Team Lead</label>

                <select
                    name="teamLead"
                    value={formData.teamLead}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Team Lead</option>

                    {users.map((user) => (
                        <option key={user._id} value={user._id}>
                            {user.name}
                        </option>
                    ))}

                </select>


                <label>Select Team Members</label>

                <div className="team-members">

                    {users.filter(
                        (user) => user._id !== formData.teamLead
                    ).map((user) => (

                        <div className="team-member" key={user._id}>

                            <input
                                type="checkbox"
                                value={user._id}
                                checked={formData.teamMembers.includes(user._id)}
                                onChange={handleMembers}
                            />

                            <label>{user.name}</label>

                        </div>

                    ))}

                </div>

                <button type="submit">
                    Create Team
                </button>

            </form>


            {/* MY INVITATIONS */}

            <h3>My Invitations</h3>

            {invitations.length === 0 ? (
                <p>No pending invitations</p>
            ) : (

                invitations.map((invitation) => (

                    <div className="team-card" key={invitation.teamId}>

                        <h3>{invitation.teamName}</h3>

                        <p>Role: {invitation.role}</p>

                        <button
                            onClick={() => handleInvitation(
                                invitation.teamId,
                                "accepted"
                            )}
                        >
                            Accept
                        </button>

                        <button
                            onClick={() => handleInvitation(
                                invitation.teamId,
                                "rejected"
                            )}
                        >
                            Reject
                        </button>

                    </div>

                ))

            )}


            {/* TEAM LIST */}

            <h3>Created Teams</h3>

            {teams.length === 0 ? (
                <p>No teams available</p>
            ) : (

                teams.map((team) => (

                    <div key={team._id} className="team-card">

                        <h3>{team.teamName}</h3>

                        <p>
                            <strong>Team Lead:</strong>{" "}
                            {team.teamLead?.name || "Waiting for acceptance"}
                        </p>

                        <p><strong>Team Members:</strong></p>

                        {team.teamMembers.map((member) => (
                            <p key={member._id}>
                                {member.name}
                            </p>
                        ))}

                        <p><strong>Invitations:</strong></p>

                        {team.teamInvitations.map((invitation, index) => {

                            const user = users.find(
                                (item) => item._id === invitation.user
                            );

                            return (
                                <p key={index}>
                                    {user?.name || invitation.user}
                                    {" - "}
                                    {invitation.role}
                                    {" - "}
                                    {invitation.status}
                                </p>
                            );
                        })}

                        <hr />

                    </div>

                ))

            )}

        </div>
    );
}

export default Team;