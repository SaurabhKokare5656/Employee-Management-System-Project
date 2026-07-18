import { useEffect, useState } from "react";
import axios from "axios";

function Contact() {

    const employeeId = Number(localStorage.getItem("employeeId"));

    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    const loadMessages = () => {

        axios.get(
            "http://localhost:8080/myMessages/" + employeeId,
            {
                headers: {
                    Authorization:
                        "Bearer " + localStorage.getItem("token")
                }
            }
        )
        .then((res) => {
            setMessages(res.data);
        })
        .catch((err) => {
            console.log(err);
        });

    };

    useEffect(() => {

        loadMessages();

    }, []);

    const sendMessage = () => {

        if(subject==="" || message===""){
            alert("Fill All Fields");
            return;
        }

        axios.post(
            "http://localhost:8080/sendMessage",
            {
                employeeId,
                subject,
                message
            },
            {
                headers: {
                    Authorization:
                        "Bearer " + localStorage.getItem("token")
                }
            }
        )
        .then(() => {

            alert("Message Sent");

            setSubject("");
            setMessage("");

            loadMessages();

        })
        .catch((err)=>{
            console.log(err);
        });

    };

    return (

        <div className="container mt-4">

            <div className="card shadow p-4">

                <h3 className="text-center mb-4">
                    Contact Admin
                </h3>

                <div className="mb-3">

                    <label>Subject</label>

                    <input
                        type="text"
                        className="form-control"
                        value={subject}
                        onChange={(e)=>setSubject(e.target.value)}
                    />

                </div>

                <div className="mb-3">

                    <label>Message</label>

                    <textarea
                        rows="4"
                        className="form-control"
                        value={message}
                        onChange={(e)=>setMessage(e.target.value)}
                    />

                </div>

                <button
                    className="btn btn-primary"
                    onClick={sendMessage}
                >
                    Send Message
                </button>

            </div>

            <br/>

            <div className="card shadow">

                <div className="card-header">

                    <h4>My Messages</h4>

                </div>

                <div className="card-body">

                    <table className="table table-bordered table-striped">

                        <thead className="table-dark">

                            <tr>

                                <th>Subject</th>
                                <th>Message</th>
                                <th>Status</th>
                                <th>Admin Reply</th>
                                <th>Date</th>

                            </tr>

                        </thead>

                        <tbody>

                        {

                            messages.map((m)=>(

                                <tr key={m.id}>

                                    <td>{m.subject}</td>

                                    <td>{m.message}</td>

                                    <td>

                                        {
                                            m.status==="REPLIED"
                                            ?
                                            <span className="badge bg-success">
                                                REPLIED
                                            </span>
                                            :
                                            <span className="badge bg-warning text-dark">
                                                PENDING
                                            </span>
                                        }

                                    </td>

                                    <td>

                                        {
                                            m.reply==null
                                            ?
                                            "-"
                                            :
                                            m.reply
                                        }

                                    </td>

                                    <td>{m.send_date}</td>

                                </tr>

                            ))

                        }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Contact;