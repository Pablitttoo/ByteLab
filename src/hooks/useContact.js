import { useState } from "react";
import { validateContact } from "../utils/validators.js";
import { findUserByEmail } from "../services/auth.js";


export default function useContact(initial = { nombre: "", correo: "", contenido: "" }) {
    const [form, setForm] = useState(initial);
    const [errors, setErrors] = useState({});
    const [msg, setMsg] = useState(null);

    const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validateContact(form);
        setErrors(errs);
        if (Object.keys(errs).length) {
            setMsg({ text: "Completa los campos marcados.", variant: "danger" });
            return;
        }
        const usuario = findUserByEmail(form.correo);
        if (usuario) {
            setMsg({ text: `Gracias ${form.nombre}. Te responderemos a ${form.correo}.`, variant: "success" });
        } else {
            setMsg({ text: "Correo no encontrado", variant: "danger" });
        }
    };

    return { form, errors, msg, onChange, handleSubmit, setForm, setErrors, setMsg };
}
