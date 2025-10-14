export function registrarUsuario({ nombre, correo, contrasena, telefono, region, comuna }) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    if (usuarios.some(u => (u.correo || "").toLowerCase() === (correo || "").toLowerCase())) {
        return { ok: false, error: "Ese correo ya está registrado." };
    }
    usuarios.push({ nombre, correo, contrasena, telefono, region, comuna });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    return { ok: true };
}


export function login(correo, contrasena) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuario = usuarios.find(
        (u) =>
            (u.correo || "").toLowerCase() === (correo || "").toLowerCase() &&
            u.contrasena === contrasena
    );

    return usuario
        ? { ok: true, usuario }
        : { ok: false, error: "Correo o contraseña incorrectos." };
}



export function findUserByEmail(correo) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const c = (correo || "").trim().toLowerCase();
    return usuarios.find(u => (u.correo || "").toLowerCase() === c) || null;
}
