import { Table, Button, Form } from "react-bootstrap";
import useCart from "../../hooks/useCart.js";

const clp = (n) => (n || 0).toLocaleString("es-CL", { style: "currency", currency: "CLP" });

export default function CartTable() {
  const { items, updateQty, removeItem } = useCart();
  if (!items.length) return null;

 return (
    <Table responsive bordered hover className="align-middle">
        <thead>
            <tr>
                <th>Producto</th>
                <th style={{ width: 120 }}>Precio</th>
                <th style={{ width: 140 }}>Cantidad</th>
                <th style={{ width: 140 }}>Subtotal</th>
                <th style={{ width: 80 }}></th>
            </tr>
        </thead>
        <tbody>
            {items.map((it) => (
                <tr key={it.id}>
                    <td>
                        <div className="d-flex align-items-center gap-3">
                            <img src={it.img} alt={it.title} style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 8 }} />
                            <div>
                                <div className="fw-semibold">{it.title}</div>
                                <small className="text-muted">ID: {it.id}</small>
                            </div>
                        </div>
                    </td>
                    <td>{clp(it.price)}</td>
                    <td>
                        <Form.Control type="number" min={1} max={99} value={it.qty} onChange={(e) => updateQty(it.id, e.target.value)} style={{ maxWidth: 100 }} />
                    </td>
                    <td className="fw-semibold">{clp(it.qty * it.price)}</td>
                    <td>
                        <Button variant="outline-danger" size="sm" onClick={() => removeItem(it.id)}>
                            Quitar
                        </Button>
                    </td>
                </tr>
            ))}
        </tbody>
    </Table>
);
}