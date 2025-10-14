import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import useCart from "../hooks/useCart.js";
import CartTable from "../components/organisms/CartTable.jsx";

const clp = (n) => (n || 0).toLocaleString("es-CL", { style: "currency", currency: "CLP" });

export default function Cart() {
    const { items, clear, total } = useCart();

    if (!items.length) {
        return (
            <Container className="my-5 text-center">
                <h3>Tu carrito está vacío</h3>
                <Button as={Link} to="/products" variant="primary" className="mt-3">
                    Ir a comprar
                </Button>
            </Container>
        );
    }

    return (
        <Container className="my-5">
            <h2 className="mb-4">Carrito</h2>
            <CartTable />

            <div className="d-flex justify-content-between align-items-center">
                <Button variant="outline-secondary" onClick={clear}>Vaciar carrito</Button>
                <div className="fs-5">Total: <strong>{clp(total)}</strong></div>
            </div>

            <div className="d-flex gap-2 mt-3">
                <Button as={Link} to="/products" variant="outline-primary">Seguir comprando</Button>

            </div>
        </Container>
    );
}
