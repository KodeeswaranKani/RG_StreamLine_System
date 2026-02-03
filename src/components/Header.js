import { Navbar, Nav, Container } from "react-bootstrap";
import { FaFacebook, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";

function Header() {
  return (
    <Navbar bg="primary" variant="dark" expand="lg" sticky="top" className="p-3">
      <Container>
        <Navbar.Brand href="#"><h3>RG Streamline System </h3></Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link href="#about">About Us</Nav.Link>
            <Nav.Link href="#services">Services</Nav.Link>
            <Nav.Link href="#contact">Contact Us</Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link><FaFacebook /></Nav.Link>
            <Nav.Link><FaLinkedin /></Nav.Link>
            <Nav.Link><FaInstagram /></Nav.Link>
            <Nav.Link href="#contact"><FaEnvelope /></Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
