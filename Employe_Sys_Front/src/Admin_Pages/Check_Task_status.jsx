import { useEffect, useState } from "react";
import axios from "axios";

function Check_Task_status() {

    const [tasks, setTasks] = useState([]);

    useEffect(() => {

        axios.get(
            "http://localhost:8080/checkTaskStatus",
            {
                headers: {
                    Authorization:
                        "Bearer " + localStorage.getItem("token")
                }
            }
        )
        .then((res) => {
            setTasks(res.data);
        })
        .catch((err) => {
            console.log(err);
        });

    }, []);

    return (

        <div className="container mt-4">

            <h3 className="mb-4">Check Task Status</h3>

            <table className="table table-bordered table-striped">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Employee</th>
                        <th>Task</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Employee Action</th>
                        <th>Date</th>

                    </tr>

                </thead>

                <tbody>

                {

                    tasks.map((t)=>(

                        <tr key={t.id}>

                            <td>{t.id}</td>
                            <td>{t.name}</td>
                            <td>{t.title}</td>
                            <td>{t.priority}</td>
                            <td>{t.status}</td>
                            <td>{t.action}</td>
                            <td>{t.assigned_date}</td>

                        </tr>

                    ))

                }

                </tbody>

            </table>

        </div>

    );

}

export default Check_Task_status;