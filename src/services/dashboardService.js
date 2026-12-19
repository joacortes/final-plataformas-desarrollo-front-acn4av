import { peticionAPI } from "./api";

export function obtenerResumen() {
    return peticionAPI("/dashboard");
}