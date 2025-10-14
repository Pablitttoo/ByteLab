import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import useCart from "../../hooks/useCart.js";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/organisms/navbar.css";

export default function NavBar() {
  const { itemCount } = useCart();

  return (
    <Navbar expand="lg" className="bl-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/">ByteLab</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">

          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/products">Productos</Nav.Link>
            <Nav.Link as={Link} to="/blog">Blog</Nav.Link>
            <Nav.Link as={Link} to="/nosotros">Nosotros</Nav.Link>
            <Nav.Link as={Link} to="/contacto">Contáctanos</Nav.Link>
            
          </Nav>

          <Nav className="ms-auto align-items-lg-center">
            
            <Nav.Link as={Link} to="/login">Iniciar Sesión</Nav.Link>
            <Nav.Link as={Link} to="/register">Registrarse</Nav.Link>

            <Nav.Link as={Link} to="/cart" className="d-flex align-items-center">
              <span role="img" aria-label="carrito">🛒</span>
              {itemCount > 0 && (
                <Badge bg="primary" pill className="ms-1">
                  {itemCount}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
