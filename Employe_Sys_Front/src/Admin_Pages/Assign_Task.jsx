import { useState } from "react";
import axios from "axios";

function Assign_task() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("LOW");
    const [employeeId, setEmployeeId] = useState("");
    const [adminId, setAdminId] = useState("");
    

    const saveTask = () => {

        axios.post(
    "http://localhost:8080/assignTask",
    {
        title,
        description,
        priority,
        employeeId,
        adminId
    },
    {
        headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
        }
    }
)
.then(() => {

    alert("Task Assigned Successfully");

    // Clear Form
    setTitle("");
    setDescription("");
    setPriority("LOW");
    setEmployeeId("");
    setAdminId("");

})
.catch((err) => {
    console.log(err);
});

    }

    return (

        <div className="container mt-5">

            <div className="card shadow p-4">

                <h3 className="text-center mb-4">Assign Task</h3>

                <div className="mb-3">

                    <label>Task Title</label>

                    <input
                        type="text"
                        className="form-control"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                </div>

                <div className="mb-3">

                    <label>Description</label>

                    <textarea
                        className="form-control"
                        rows="4"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                </div>

                <div className="mb-3">

                    <label>Priority</label>

                    <select
                        className="form-select"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >

                        <option>LOW</option>
                        <option>MEDIUM</option>
                        <option>HIGH</option>

                    </select>

                </div>

                <div className="mb-3">

                    <label>Employee Id</label>

                    <input
                        type="number"
                        className="form-control"
                        value={employeeId}
                        onChange={(e) => setEmployeeId(e.target.value)}
                    />

                </div>

                <div className="mb-3">

                    <label>Admin Id</label>

                    <input
                        type="number"
                        className="form-control"
                        value={adminId}
                        onChange={(e) => setAdminId(e.target.value)}
                    />

                </div>

                <button
                    className="btn btn-primary"
                    onClick={saveTask}
                >
                    Assign Task
                </button>

            </div>

        </div>

    );

}

export default Assign_task;