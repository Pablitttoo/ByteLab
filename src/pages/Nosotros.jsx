import { Container, Row, Col } from "react-bootstrap";


export default function Nosotros() {
  return (
    <Container className="my-5" style={{ maxWidth: 1000 }}>
      <header className="mb-4">
        <h2 className="mb-2">Nosotros</h2>
        <p className="text-muted">
          En ByteLab acercamos la tecnología con productos confiables y una experiencia simple.
        </p>
      </header>

      <Row className="g-4">
        <Col md={6}>
          <div className="p-4 bg-light rounded h-100">
            <h4 className="mb-2">Misión</h4>
            <p className="mb-0">
              Democratizar el acceso a la tecnología en Chile con calidad, precios claros y soporte cercano.
            </p>
          </div>
        </Col>
        <Col md={6}>
          <div className="p-4 bg-light rounded h-100">
            <h4 className="mb-2">Visión</h4>
            <p className="mb-0">
              Ser la tienda tecnológica de referencia por confianza, innovación y servicio.
            </p>
          </div>
        </Col>
      </Row>

      <Row className="g-4 mt-1">
        <Col md={6}>
          <div className="p-4 bg-light rounded h-100">
            <h5 className="mb-2">Ética & Compromisos</h5>
            <ul className="mb-0">
              <li>Transparencia en precios, stock y garantías.</li>
              <li>Publicidad responsable y sin letra chica.</li>
              <li>Privacidad y seguridad de datos.</li>
              <li>Soporte post-venta resolutivo.</li>
            </ul>
          </div>
        </Col>
        <Col md={6}>
          <div className="p-4 bg-light rounded h-100">
            <h5 className="mb-2">Valores</h5>
            <ul className="mb-0">
              <li>Honestidad y confianza</li>
              <li>Orientación al cliente</li>
              <li>Calidad y mejora continua</li>
              <li>Inclusión y respeto</li>
            </ul>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
