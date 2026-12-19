import { peticionAPI } from "./api";

export function listarAsegurados() {
    return peticionAPI("/asegurados");
}

export function crearAsegurado(asegurado) {
    return peticionAPI("/asegurados", {
        method: "POST",
        body: JSON.stringify(asegurado)
    });
}

export function eliminarAsegurado(id) {
    return peticionAPI(`/asegurados/${id}`, {
        method: "DELETE"
    });
}