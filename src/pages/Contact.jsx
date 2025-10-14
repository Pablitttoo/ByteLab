import { Container, Form, Button, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import useContact from "../hooks/useContact.js";

export default function Contact() {
  const { form, errors, msg, onChange, handleSubmit } = useContact();

  return (
    <Container className="my-5" style={{ maxWidth: 720 }}>
      <h2 className="mb-4 text-center">Contacto</h2>

      {msg?.text && <Alert variant={msg.variant}>{msg.text}</Alert>}

      <Form noValidate onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="nombre">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            type="text" name="nombre" value={form.nombre}
            onChange={onChange} isInvalid={!!errors.nombre}
          />
          <Form.Control.Feedback type="invalid">{errors.nombre}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="correo">
          <Form.Label>Correo</Form.Label>
          <Form.Control
            type="text" name="correo" value={form.correo}
            onChange={onChange} isInvalid={!!errors.correo}
          />
          <Form.Control.Feedback type="invalid">{errors.correo}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-4" controlId="contenido">
          <Form.Label>Mensaje</Form.Label>
          <Form.Control
            as="textarea" rows={4} name="contenido" value={form.contenido}
            onChange={onChange} isInvalid={!!errors.contenido}
          />
          <Form.Control.Feedback type="invalid">{errors.contenido}</Form.Control.Feedback>
        </Form.Group>

        <div className="d-flex align-items-center gap-3">
          <Button type="submit" variant="primary">Enviar Mensaje</Button>
          <div className="ms-3">
            <Link to="/register">Registro</Link> · <Link to="/login">Inicia sesión</Link>
          </div>
        </div>
      </Form>
    </Container>
  );
}
