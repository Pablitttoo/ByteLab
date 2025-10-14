import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "../components/molecules/ProductCard.jsx";
import { products } from "../data/products.js";

export default function Products() {
return (
    <Container className="my-5">
        <h2 className="mb-4 text-center">Todos los productos</h2>
        <Row className="g-4">
            {products.map((p) => (
                <Col key={p.id} xs={12} sm={6} md={4} lg={3}>
                    <ProductCard id={p.id} img={p.img} title={p.title} description={p.description} price={p.price} />
                </Col>
            ))}
        </Row>
    </Container>
);
}