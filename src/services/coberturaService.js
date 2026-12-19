import { peticionAPI } from "./api";

export function listarCoberturas() {
    return peticionAPI("/coberturas");
}