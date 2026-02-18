import { Navbar, Container, Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";

export default function AppNavbar() {
  const linkClass = ({ isActive }) =>
    `px-2 nav-link ${isActive ? "fw-bold text-primary" : "text-dark"}`;

  return (
    <Navbar bg="white" expand="lg" className="border-bottom sticky-top">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="fw-bold">
          MyProfile<span className="text-primary">.</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            <NavLink to="/" className={linkClass} end>
              Home
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
            <NavLink to="/skills" className={linkClass}>
              Skills
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
