import { useEffect, useState } from "react";
import axios from "axios";

function Action_task() {

    const [tasks, setTasks] = useState([]);

    const employeeId = localStorage.getItem("employeeId");

    useEffect(() => {

        axios.get(
            "http://localhost:8080/viewTask/" + employeeId,
            {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token")
                }
            }
        ).then((res) => {

            setTasks(res.data);

        });

    }, []);

    const updateTask = (task) => {

        axios.put(
            "http://localhost:8080/updateTaskStatus",
            {
                taskId: task.id,
                status: task.status,
                action: task.action
            },
            {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token")
                }
            }
        ).then(() => {

            alert("Task Updated");

        });

    }

    return (

        <div className="container mt-4">

            <h3>Employee Action</h3>

            <table className="table table-bordered">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Task</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Employee Action</th>
                        <th>Save</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        tasks.map((task, index) => (

                            <tr key={task.id}>

                                <td>{task.id}</td>

                                <td>{task.title}</td>

                                <td>{task.priority}</td>

                                <td>{task.action}</td>

                                <td>

                                    <select

                                        className="form-select"

                                        value={task.status}

                                        onChange={(e) => {

                                            const data = [...tasks];

                                            data[index].status = e.target.value;

                                            setTasks(data);

                                        }}

                                    >

                                        <option>PENDING</option>
                                        <option>IN_PROGRESS</option>
                                        <option>COMPLETED</option>

                                    </select>

                                </td>

                                <td>

                                    <textarea

                                        className="form-control"

                                        value={task.action || ""}

                                        onChange={(e) => {

                                            const data = [...tasks];

                                            data[index].action = e.target.value;

                                            setTasks(data);

                                        }}

                                    />

                                </td>

                                <td>

                                    <button

                                        className="btn btn-success"

                                        onClick={() => updateTask(task)}

                                    >

                                        Save

                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default Action_task;