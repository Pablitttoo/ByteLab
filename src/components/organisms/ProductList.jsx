import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ProductCard from '../molecules/ProductCard';
import { popularProducts } from '../../data/products';

export default function ProductList() {
    return (
        <Container className="my-5">
            <h2 className="mb-4 text-center">MÁS POPULARES</h2>
            <Row className="g-4">
                {popularProducts.map((p) => (
                    <Col key={p.id} xs={12} sm={6} md={4}>
                        <ProductCard id={p.id} img={p.img} title={p.title} description={p.description} price={p.price} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}