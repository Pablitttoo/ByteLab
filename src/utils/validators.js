export const regexCorreo = /^[a-z0-9._%+-]+@(gmail\.com|duoc\.cl|profesor\.duoc\.cl)$/i;

export function validateRegister(form) {
    const e = {};
    const correo = (form.correo ?? "").trim().toLowerCase();

    if (!correo) e.correo = "El correo es obligatorio.";
    else if (correo.length > 100) e.correo = "El correo no puede superar los 100 caracteres.";
    else if (!regexCorreo.test(correo)) e.correo = "Usa @gmail.com, @duoc.cl o @profesor.duoc.cl.";

    if (!form.contrasena) e.contrasena = "La contraseña es obligatoria.";
    else if (form.contrasena.length < 4 || form.contrasena.length > 10)
        e.contrasena = "La contraseña debe tener entre 4 y 10 caracteres.";

    if ((form.confirmar ?? "") !== (form.contrasena ?? ""))
        e.confirmar = "Las contraseñas no coinciden.";

    return e;
}

export function validateLogin({ correo, contrasena }) {
    const e = {};
    const c = (correo ?? "").trim().toLowerCase();

    if (!c) e.correo = "El correo es obligatorio.";
    else if (c.length > 100) e.correo = "El correo no puede superar los 100 caracteres.";
    else if (!regexCorreo.test(c)) e.correo = "Usa @gmail.com, @duoc.cl o @profesor.duoc.cl.";

    if (!contrasena) e.contrasena = "La contraseña es obligatoria.";
    else if (contrasena.length < 4 || contrasena.length > 10)
        e.contrasena = "La contraseña debe tener entre 4 y 10 caracteres.";

    return e;
}


export function validateContact({ nombre, correo, contenido }) {
    const e = {};
    const c = (correo || "").trim().toLowerCase();

    if (!nombre) e.nombre = "El nombre es obligatorio.";
    if (!c) e.correo = "El correo es obligatorio.";
    else if (c.length > 100) e.correo = "Máximo 100 caracteres.";
    else if (!regexCorreo.test(c)) e.correo = "Correo inválido.";

    if (!contenido) e.contenido = "El mensaje es obligatorio.";
    return e;
}