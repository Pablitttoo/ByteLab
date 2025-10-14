import { Link } from "react-router-dom";
import { Form, Button, Alert } from "react-bootstrap";
import useLogin from "../hooks/useLogin.js";
import logo from "../assets/images/logo_bytelab.webp";
import "../styles/pages/Login.css";

export default function Login() {
  const { form, errors, msg, onChange, handleSubmit } = useLogin();

  return (

    
    <div className="login-page container py-5" style={{ maxWidth: 460 }}>
      
      <div className="text-center mb-4">
        <Link to="/" style={{ display: "inline-block" }}>
          <img src={logo} alt="ByteLab" height={220} />
        </Link>
        <h2 className="mb-4 text-center"> Inicio Sesión </h2>
      </div>

      {msg?.text && <Alert variant={msg.variant}>{msg.text}</Alert>}

      <Form noValidate onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="correo">
          <Form.Label>Correo</Form.Label>
          <Form.Control type="text" name="correo" placeholder="tu.correo@ejemplo.com" value={form.correo} onChange={onChange} isInvalid={!!errors.correo} />
          <Form.Control.Feedback type="invalid">
            {errors.correo}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-4" controlId="contrasena">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control type="password" name="contrasena" placeholder="••••" value={form.contrasena} onChange={onChange} isInvalid={!!errors.contrasena} />
          <Form.Control.Feedback type="invalid">
            {errors.contrasena}
          </Form.Control.Feedback>
        </Form.Group>

        <Button type="submit" className="w-100">Iniciar sesión</Button>
      </Form>
    </div>
  );
}
