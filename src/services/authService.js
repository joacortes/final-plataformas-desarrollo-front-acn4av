import { peticionAPI } from "./api";

export function iniciarSesion(email, password) {
    return peticionAPI("/usuarios/login", {
        method: "POST",
        body: JSON.stringify({
            email,
            password
        })
    });
}

export function obtenerPerfil() {
    return peticionAPI("/usuarios/perfil");
}

export function cambiarPassword(passwordActual, passwordNueva) {
    return peticionAPI("/usuarios/cambiar-password", {
        method: "PATCH",
        body: JSON.stringify({
            passwordActual,
            passwordNueva
        })
    });
}