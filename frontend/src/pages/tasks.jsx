
import { useState, useEffect } from "react";
import API from "../components/api";

function Tasks() {

    const [tasks, setTasks] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        description: ""
    });

    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };


    // GET TASKS
    const getTasks = async () => {
        try {
            const response = await API.get(
                "/api/tasks",
                config
            );

            setTasks(response.data.data);

        } catch (error) {
            console.log(error.response?.data);
            setError("Unable to fetch tasks");
        }
    };


    useEffect(() => {
        getTasks();
    }, []);


    // HANDLE INPUT
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };


    // CREATE / UPDATE TASK
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            if (editId) {

                await API.put(
                    `/api/tasks/${editId}`,
                    formData,
                    config
                );

                setEditId(null);

            } else {

                await API.post(
                    "/api/tasks",
                    formData,
                    config
                );

            }

            setFormData({
                title: "",
                description: ""
            });

            setError("");
            getTasks();

        } catch (error) {
            console.log(error.response?.data);
            setError("Unable to save task");
        }
    };


    // EDIT TASK
    const handleEdit = (task) => {

        setEditId(task._id);

        setFormData({
            title: task.title,
            description: task.description || ""
        });

    };


    // UPDATE STATUS
    const handleComplete = async (task) => {

        try {

            await API.put(
                `/api/tasks/${task._id}`,
                {
                    title: task.title,
                    description: task.description,
                    status: "Completed"
                },
                config
            );

            getTasks();

        } catch (error) {
            console.log(error.response?.data);
            setError("Unable to update task");
        }

    };


    // DELETE TASK
    const handleDelete = async (taskId) => {

        try {

            await API.delete(
                `/api/tasks/${taskId}`,
                config
            );

            getTasks();

        } catch (error) {
            console.log(error.response?.data);
            setError("Unable to delete task");
        }

    };


    return (

        <div>

            <h2>My Tasks</h2>

            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="title"
                    placeholder="Enter task title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="description"
                    placeholder="Enter description"
                    value={formData.description}
                    onChange={handleChange}
                />

                <button type="submit">
                    {editId ? "Update Task" : "Create Task"}
                </button>

                {editId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditId(null);
                            setFormData({
                                title: "",
                                description: ""
                            });
                        }}
                    >
                        Cancel
                    </button>
                )}

            </form>


            <h3>My Task List</h3>

            {tasks.length === 0 ? (

                <p>No tasks available</p>

            ) : (

                tasks.map((task) => (

                    <div key={task._id}>

                        <h4>{task.title}</h4>

                        <p>{task.description}</p>

                        <p>Status: {task.status}</p>

                        <button
                            onClick={() => handleEdit(task)}
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => handleComplete(task)}
                            disabled={task.status === "Completed"}
                        >
                            Complete
                        </button>

                        <button
                            onClick={() => handleDelete(task._id)}
                        >
                            Delete
                        </button>

                        <hr />

                    </div>

                ))

            )}

        </div>

    );

}

export default Tasks;
