import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import useCart from "../../hooks/useCart.js";
import "../../styles/molecules/product-card.css";

const clp = (n) => n?.toLocaleString("es-CL", { style: "currency", currency: "CLP" });

export default function ProductCard({ id, img, title, description, price }) {
  const { addItem } = useCart();

  const handleAdd = () => {
  
    addItem({ id, title, price, img }, 1);
  };

  return (
    <Card className="h-100 product-card">
      <Card.Img src={img} alt={title} className="product-card__img" />
      <Card.Body className="d-flex flex-column product-card__body">
        <Card.Title className="mb-1">{title}</Card.Title>
        {description && (
          <Card.Text className="text-muted small flex-grow-1">{description}</Card.Text>
        )}
        <div className="d-flex justify-content-between align-items-center mt-auto">
         
          <Button as={Link} to={`/products/${id}`} variant="outline-primary" size="sm">
            {clp(price)}
          </Button>
           
          <Button variant="primary" size="sm" onClick={handleAdd}>
            Agregar
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
