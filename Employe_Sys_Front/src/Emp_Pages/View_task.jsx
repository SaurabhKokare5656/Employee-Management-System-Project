import { useEffect, useState } from "react";
import axios from "axios";

function View_Task() {

    const [tasks,setTasks]=useState([]);

    const employeeId=localStorage.getItem("employeeId");

    useEffect(()=>{

        axios.get(
            "http://localhost:8080/viewTask/"+employeeId,
            {
                headers:{
                    Authorization:
                    "Bearer "+localStorage.getItem("token")
                }
            }
        )
        .then((res)=>{
            setTasks(res.data);
        })
        .catch((err)=>{
            console.log(err);
        });

    },[]);

    return(

        <div className="container mt-4">

            <h3 className="mb-3">My Tasks</h3>

            <table className="table table-bordered table-striped">

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Assigned Date</th>
                    </tr>

                </thead>

                <tbody>

                {
                    tasks.map((t)=>(
                        <tr key={t.id}>

                            <td>{t.id}</td>
                            <td>{t.title}</td>
                            <td>{t.description}</td>
                            <td>{t.priority}</td>
                            <td>{t.status}</td>
                            <td>{t.assigned_date}</td>

                        </tr>
                    ))
                }

                </tbody>

            </table>

        </div>

    );
}

export default View_Task;