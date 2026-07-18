import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Emp_Home() {

    const navigate = useNavigate();

    const employeeId = localStorage.getItem("employeeId");

    const [summary, setSummary] = useState({
        total: 0,
        pending: 0,
        completed: 0
    });

    useEffect(() => {

        axios.get(
            "http://localhost:8080/employeeDashboard/" + employeeId,
            {
                headers: {
                    Authorization:
                        "Bearer " + localStorage.getItem("token")
                }
            }
        )
        .then((res) => {
            setSummary(res.data);
        })
        .catch((err) => {
            console.log(err);
        });

    }, []);

    return (

        <Container className="mt-4">

            {/* Welcome */}

            <div className="p-5 bg-primary text-white rounded shadow text-center">

                <h1>Employee Management System</h1>

                <h4 className="mt-3">
                    Welcome Employee 👋
                </h4>

                <p>
                    Manage your daily tasks, update progress and communicate with Admin.
                </p>

                <Button
                    variant="light"
                    className="me-3"
                    onClick={() => navigate("/view_task")}
                >
                    View Tasks
                </Button>

                <Button
                    variant="warning"
                    onClick={() => navigate("/action_task")}
                >
                    Update Task
                </Button>

            </div>

            {/* Statistics */}

            <Row className="mt-4">

                <Col md={4}>

                    <Card className="shadow text-center p-4">

                        <h2 className="text-primary">
                            {summary.total}
                        </h2>

                        <h5>Total Tasks</h5>

                    </Card>

                </Col>

                <Col md={4}>

                    <Card className="shadow text-center p-4">

                        <h2 className="text-warning">
                            {summary.pending}
                        </h2>

                        <h5>Pending Tasks</h5>

                    </Card>

                </Col>

                <Col md={4}>

                    <Card className="shadow text-center p-4">

                        <h2 className="text-success">
                            {summary.completed}
                        </h2>

                        <h5>Completed Tasks</h5>

                    </Card>

                </Col>

            </Row>

            {/* Quick Actions */}

            <Row className="mt-5">

                <Col md={3}>

                    <Card className="shadow">

                        <Card.Body className="text-center">

                            <h1>📋</h1>

                            <Card.Title>View Tasks</Card.Title>

                            <Card.Text>
                                Check all assigned tasks.
                            </Card.Text>

                            <Button
                                variant="primary"
                                onClick={() => navigate("/view_task")}
                            >
                                Open
                            </Button>

                        </Card.Body>

                    </Card>

                </Col>

                <Col md={3}>

                    <Card className="shadow">

                        <Card.Body className="text-center">

                            <h1>✅</h1>

                            <Card.Title>Task Action</Card.Title>

                            <Card.Text>
                                Update task progress.
                            </Card.Text>

                            <Button
                                variant="success"
                                onClick={() => navigate("/action_task")}
                            >
                                Open
                            </Button>

                        </Card.Body>

                    </Card>

                </Col>

                <Col md={3}>

                    <Card className="shadow">

                        <Card.Body className="text-center">

                            <h1>💬</h1>

                            <Card.Title>Contact Admin</Card.Title>

                            <Card.Text>
                                Send message to Admin.
                            </Card.Text>

                            <Button
                                variant="warning"
                                onClick={() => navigate("/contact")}
                            >
                                Open
                            </Button>

                        </Card.Body>

                    </Card>

                </Col>

                <Col md={3}>

                    <Card className="shadow">

                        <Card.Body className="text-center">

                            <h1>👤</h1>

                            <Card.Title>My Profile</Card.Title>

                            <Card.Text>
                                View your profile.
                            </Card.Text>

                            <Button
                                variant="dark"
                            >
                                Open
                            </Button>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>

            {/* Recent Activity */}

            <Row className="mt-5">

                <Col>

                    <Card className="shadow">

                        <Card.Header>

                            <h4>Recent Activity</h4>

                        </Card.Header>

                        <Card.Body>

                            <ul>

                                <li>✔ Check newly assigned tasks.</li>

                                <li>✔ Update task progress regularly.</li>

                                <li>✔ Contact Admin if any issue occurs.</li>

                                <li>✔ Complete tasks before deadline.</li>

                            </ul>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>

            {/* About */}

            <Row className="mt-5 mb-5">

                <Col>

                    <Card className="shadow p-4 text-center">

                        <h3>Employee Management System</h3>

                        <p className="text-muted">

                            Employee Management System helps employees manage assigned
                            tasks, update work status, communicate with administrators,
                            and monitor daily activities efficiently.

                        </p>

                    </Card>

                </Col>

            </Row>

        </Container>

    );

}

export default Emp_Home;