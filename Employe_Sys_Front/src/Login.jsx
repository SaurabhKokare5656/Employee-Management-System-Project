import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

    e.preventDefault();

    try {

        const res = await axios.post("http://localhost:8080/login",{
    email,
    password
});

const token = res.data;

localStorage.setItem("token",token);

const decoded = jwtDecode(token);


localStorage.setItem("employeeId", decoded.id);
localStorage.setItem("role", decoded.role);

if(decoded.role==="ADMIN"){
    navigate("/admin_home");
}
else{
    navigate("/emp_home");
}

    } catch (err) {

        console.log(err);
        alert("Login Failed");
    }
};
    

    return (
        <div className="container vh-100 d-flex justify-content-center align-items-center">

            <div className="col-md-4">

                <div className="card shadow p-4">

                    <h3 className="text-center mb-4">Login</h3>

                    <form onSubmit={handleLogin}>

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

                        <button type="submit" className="btn btn-primary w-100">
                            Login
                        </button>

                        <p className="text-center mt-3">
                            <Link to="/sign_up">Create Account</Link>
                        </p>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default Login;