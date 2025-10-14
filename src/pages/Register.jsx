import { Form, Button, Alert, Row, Col } from "react-bootstrap";
import useRegister from "../hooks/useRegister.js";
import logo from "../assets/images/logo_registro.png";
import { Link } from "react-router-dom";

export default function Register() {
    const { form, errors, msg, onChange, handleSubmit } = useRegister();

    return (
        <div className="container py-5" style={{ maxWidth: 520 }}>
            
            <div className="text-center mb-4">
                <Link to="/" style={{ display: "inline-block" }}>
                    <img src={logo} alt="ByteLab" height={125} />
                </Link>
            </div>

            <h2 className="mb-4 text-center"> Registro </h2>


            {msg?.text && <Alert variant={msg.variant}>{msg.text}</Alert>}

            <Form noValidate onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="nombre">
                    <Form.Label>Nombre</Form.Label>
                    <Form.Control type="text" name="nombre" value={form.nombre} onChange={onChange} />
                </Form.Group>

                <Form.Group className="mb-3" controlId="correo">
                    <Form.Label>Correo*</Form.Label>
                    <Form.Control type="text" name="correo" placeholder="ejemplo@correo.com" value={form.correo} onChange={onChange} isInvalid={!!errors.correo} />
                    <Form.Control.Feedback type="invalid">
                        {errors.correo}
                    </Form.Control.Feedback>
                </Form.Group>

                <Row>
                    <Col md={6}>
                        <Form.Group className="mb-3" controlId="contrasena">
                            <Form.Label>Contraseña*</Form.Label>
                            <Form.Control type="password" name="contrasena" value={form.contrasena} onChange={onChange} isInvalid={!!errors.contrasena} />
                            <Form.Control.Feedback type="invalid">
                                {errors.contrasena}
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group className="mb-3" controlId="confirmar">
                            <Form.Label>Confirmar contraseña*</Form.Label>
                            <Form.Control type="password" name="confirmar" value={form.confirmar} onChange={onChange} isInvalid={!!errors.confirmar} />
                            <Form.Control.Feedback type="invalid">
                                {errors.confirmar}
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group className="mb-3" controlId="telefono">
                    <Form.Label>Teléfono</Form.Label>
                    <Form.Control type="text" name="telefono" placeholder="+569..." onChange={onChange} />
                </Form.Group>
                <Row>
                    <Col md={6}>
                        <Form.Group className="mb-3" controlId="region">
                            <Form.Label>Región</Form.Label>
                            <Form.Select name="region" value={form.region} nChange={onChange} >
                                <option value="">Seleccione una región</option>
                                <option value="metropolitana">Región Metropolitana</option>
                                <option value="valparaiso">Valparaíso</option>
                                <option value="biobio">Biobío</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group className="mb-4" controlId="comuna">
                            <Form.Label>Comuna</Form.Label>
                            <Form.Select name="comuna" value={form.comuna} onChange={onChange}>
                                <option value="">Seleccione una comuna</option>
                                <option value="santiago">Santiago</option>
                                <option value="maipu">Maipú</option>
                                <option value="valparaiso">Valparaíso</option>
                                <option value="concepcion">Concepción</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>

                <Button type="submit" className="w-100">Registrarse</Button>
            </Form>
        </div>
    );
}
