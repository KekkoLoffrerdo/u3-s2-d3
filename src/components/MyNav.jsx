import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import Logo from "../assets/netflix_logo.png";
import Profilo from "../assets/avatar.png";

const MyNav = () => (
  <Navbar expand="lg" bg="dark" variant="dark" className="px-4">
    <Container fluid>
      <Navbar.Brand as={Link} to="/">
        <img src={Logo} alt="Netflix" height="30" />
      </Navbar.Brand>

      <Navbar.Toggle aria-controls="navbarMenu" />

      <Navbar.Collapse id="navbarMenu">
        <Nav className="me-auto mb-2 mb-lg-0 gap-2">
          <Nav.Link as={Link} to="/">
            Home
          </Nav.Link>

          <Nav.Link as={Link} to="/tv-shows">
            TV Shows
          </Nav.Link>

          <Nav.Link as={Link} to="/">
            Movies
          </Nav.Link>

          <Nav.Link as={Link} to="/">
            Recently Added
          </Nav.Link>

          <Nav.Link as={Link} to="/">
            My List
          </Nav.Link>

          <Nav.Link as={Link} to="/account">
            Account
          </Nav.Link>
        </Nav>

        <div className="d-flex align-items-center gap-3 text-white">
          <i className="bi bi-search"></i>
          <span className="small">KIDS</span>
          <i className="bi bi-bell-fill"></i>
          <img src={Profilo} alt="Profile" className="profile-img" />
          <i className="bi bi-caret-down-fill"></i>
        </div>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

export default MyNav;
