import { peticionAPI } from "./api";

export function listarUsuarios() {
    return peticionAPI("/usuarios");
}

export function crearUsuario(usuario) {
    return peticionAPI("/usuarios", {
        method: "POST",
        body: JSON.stringify(usuario)
    });
}

export function eliminarUsuario(id) {
    return peticionAPI(`/usuarios/${id}`, {
        method: "DELETE"
    });
}