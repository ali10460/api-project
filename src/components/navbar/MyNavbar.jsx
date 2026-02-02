import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Offcanvas from "react-bootstrap/Offcanvas";
import { NavLink } from "react-router-dom";

import "./MyNavbar.css";

function MyNavbar() {
  let activeStyle = {
    borderBottom: "2px solid black",
  };

  const expand = "md";
  return (
    <Navbar
      key={expand}
      expand={expand}
      style={{
        backgroundColor: "#0fb8e7",
      }}
      className="mb-3"
    >
      <Container>
        <Navbar.Brand className="lalezar  fs-4" href="#">
          سیستم مدیریت
        </Navbar.Brand>
        <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
        <Navbar.Offcanvas
          id={`offcanvasNavbar-expand-${expand}`}
          aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
          placement="start"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title
              className="lalezar  fs-4"
              id={`offcanvasNavbarLabel-expand-${expand}`}
            >
              سیستم مدیریت
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Nav className="justify-content-end flex-grow-1 pe-3">
              <NavLink
                style={({ isActive }) => (isActive ? activeStyle : null)}
                className="nav-link"
                to="/"
              >
                صفحه اصلی
              </NavLink>
              <NavLink
                style={({ isActive }) => (isActive ? activeStyle : undefined)}
                className="nav-link"
                to="/add-article"
              >
                ساخت مقاله
              </NavLink>
              <NavLink
                style={({ isActive }) => (isActive ? activeStyle : undefined)}
                className="nav-link"
                to="/about"
              >
                درباره
              </NavLink>
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;
