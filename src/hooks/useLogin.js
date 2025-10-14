import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { validateLogin } from "../utils/validators.js";
import { login } from "../services/auth.js";

export default function useLogin(initial = { correo: "", contrasena: "" }) {
    const [form, setForm] = useState(initial);
    const [errors, setErrors] = useState({});
    const [msg, setMsg] = useState(null);
    const navigate = useNavigate();

    const onChange = (e) =>
        setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validateLogin(form);
        setErrors(errs);
        if (Object.keys(errs).length) return;

        const { ok, error } = login(form.correo, form.contrasena);
        if (ok) {
            setMsg({ text: "¡Inicio de sesión exitoso! Bienvenido a ByteLab...", variant: "success" });
            setTimeout(() => navigate("/"), 1500);
        } else {
            setMsg({ text: error, variant: "danger" });
        }
    };

    return { form, errors, msg, onChange, handleSubmit, setForm, setErrors, setMsg };
}
