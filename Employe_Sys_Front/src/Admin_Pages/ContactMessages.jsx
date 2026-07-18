import { useEffect, useState } from "react";
import axios from "axios";

function ContactMessages() {

    const [messages, setMessages] = useState([]);

    const loadMessages = () => {

        axios.get(
            "http://localhost:8080/contactMessages",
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

    const sendReply = (id, reply) => {

        axios.put(
            "http://localhost:8080/replyMessage",
            {
                id,
                reply
            },
            {
                headers: {
                    Authorization:
                        "Bearer " + localStorage.getItem("token")
                }
            }
        )
        .then(() => {

            alert("Reply Sent");

            loadMessages();

        })
        .catch((err) => {

            console.log(err);

        });

    };

    return (

        <div className="container mt-4">

            <h3 className="mb-3">
                Employee Contact Messages
            </h3>

            <table className="table table-bordered table-striped">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Employee</th>
                        <th>Subject</th>
                        <th>Message</th>
                        <th>Status</th>
                        <th>Reply</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                {

                    messages.map((m)=>(

                        <tr key={m.id}>

                            <td>{m.id}</td>

                            <td>{m.name}</td>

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

                                <textarea

                                    className="form-control"

                                    rows="2"

                                    defaultValue={m.reply || ""}

                                    onChange={(e)=>{

                                        m.reply=e.target.value;

                                    }}

                                />

                            </td>

                            <td>

                                <button

                                    className="btn btn-success"

                                    onClick={()=>sendReply(m.id,m.reply)}

                                >

                                    Send Reply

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

export default ContactMessages;