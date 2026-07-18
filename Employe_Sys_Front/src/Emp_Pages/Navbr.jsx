import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link, useLocation } from 'react-router-dom';

function NavbrAdmin() {

  const location = useLocation();

  if (location.pathname === "/") {
    return null;
  }

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">Navbar scroll</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >

            <Nav.Link as={Link} to="/emp_home">Home</Nav.Link>

            

            <Nav.Link as={Link} to="/View_Task">
              View Task
            </Nav.Link>

            <Nav.Link as={Link} to="/Action_Task">
              Action Task
            </Nav.Link>

            <Nav.Link as={Link} to="/All_Task">
              All Task
            </Nav.Link>

            <Nav.Link as={Link} to="/Contact">
              Contact
            </Nav.Link>

            

          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbrAdmin;