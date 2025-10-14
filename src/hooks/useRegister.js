import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { validateRegister } from "../utils/validators";
import { registrarUsuario } from "../services/auth";

export default function useRegister(initial = {
    nombre: "", correo: "", contrasena: "", confirmar: "",
    telefono: "", region: "", comuna: ""
}) {
    const [form, setForm] = useState(initial);
    const [errors, setErrors] = useState({});
    const [msg, setMsg] = useState(null);
    const navigate = useNavigate();

    const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validateRegister(form);
        setErrors(errs);
        if (Object.keys(errs).length) return;

        const { ok, error } = registrarUsuario({
            ...form, correo: form.correo.trim().toLowerCase(),
        });

        if (!ok) { setMsg({ text: error, variant: "danger" }); return; }

        setMsg({ text: "¡Registro exitoso! Redirigiendo…", variant: "success" });
        setTimeout(() => navigate("/"), 1500);
    };

    return { form, errors, msg, onChange, handleSubmit, setForm, setErrors, setMsg };
}
