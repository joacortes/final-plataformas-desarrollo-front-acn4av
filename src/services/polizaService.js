import { peticionAPI } from "./api";

export function listarPolizas() {
    return peticionAPI("/polizas");
}

export function emitirPoliza(poliza) {
    return peticionAPI("/polizas", {
        method: "POST",
        body: JSON.stringify(poliza)
    });
}

export function anularPoliza(id) {
    return peticionAPI(`/polizas/${id}/anular`, {
        method: "PATCH"
    });
}