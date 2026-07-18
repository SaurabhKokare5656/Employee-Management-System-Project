import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Sign_up() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("EMPLOYEE");

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            await axios.post("http://localhost:8080/save", {
                name,
                email,
                password,
                role
            });

            alert("Registration Successful");
            navigate("/");

        } catch (err) {
            console.log(err);
            alert(err.response?.data || "Registration Failed");
        }
    };

    return (

        <div className="container vh-100 d-flex justify-content-center align-items-center">

            <div className="col-md-4">

                <div className="card shadow p-4">

                    <h3 className="text-center mb-4">Register</h3>

                    <form onSubmit={handleRegister}>

                        <div className="mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <select
                                className="form-select"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="EMPLOYEE">EMPLOYEE</option>
                                <option value="ADMIN">ADMIN</option>
                            </select>
                        </div>

                        <button type="submit" className="btn btn-success w-100">
                            Register
                        </button>

                        <p className="text-center mt-3">
                            <Link to="/">Back to Login</Link>
                        </p>

                    </form>

                </div>

            </div>

        </div>

    );
}

export default Sign_up;