import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import { products } from "../data/products.js";
import useCart from "../hooks/useCart.js";

const clp = (n) => n.toLocaleString("es-CL", { style: "currency", currency: "CLP" });

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === String(id));
  const { addItem } = useCart();

  if (!product) {
    return (
      <Container className="my-5">
        <h3>Producto no encontrado</h3>
        <Button as={Link} to="/products" className="mt-3" variant="primary">
          Volver a productos
        </Button>
      </Container>
    );
  }

  const handleAdd = () => {

    addItem(
      { id: product.id, title: product.title, price: product.price, img: product.img },
      1
    );
  };

  return (
    <Container className="my-5">
      <Row className="g-4">
        <Col md={6}>
          <img
            src={product.img}
            alt={product.title}
            style={{ width: "100%", borderRadius: 12, objectFit: "cover" }}
          />
        </Col>
        <Col md={6}>
          <h2 className="mb-2">{product.title}</h2>
          <p className="text-muted">{product.description}</p>
          <h4 className="mb-3">{clp(product.price)}</h4>
          <div className="d-flex gap-2">
            <Button variant="primary" onClick={handleAdd}>
              Agregar al carrito
            </Button>
            <Button as={Link} to="/products" variant="primary">
              Seguir comprando
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
