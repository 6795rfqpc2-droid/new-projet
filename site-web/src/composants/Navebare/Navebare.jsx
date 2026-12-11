import "./Navebare.css";

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from "react-router-dom";
import { FaReact } from "react-icons/fa";
import { IoHome } from "react-icons/io5";
import { MdMiscellaneousServices } from "react-icons/md";
import { IoMdContact } from "react-icons/io";
import { IoPersonCircle } from "react-icons/io5";

function Navebare() {
  return (
    <Navbar expand="lg" className="navbar-custom">
      <Container>
        <FaReact className="logo-icon" />
        <Navbar.Brand as={Link} to="/" className="brand">MonSite</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="nav-links ms-auto">
            <IoHome />
            <Nav.Link as={Link} to="/" className="nav-item">Accueil</Nav.Link>

            <MdMiscellaneousServices />
            <Nav.Link as={Link} to="/service" className="nav-item">Services</Nav.Link>

            <IoMdContact />
            <Nav.Link as={Link} to="/contact" className="nav-item">Contact</Nav.Link>

            <IoPersonCircle />
            <Nav.Link as={Link} to="/propos" className="nav-item">Propos</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navebare;