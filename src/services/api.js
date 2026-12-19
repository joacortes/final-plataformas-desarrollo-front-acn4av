const API_URL = import.meta.env.VITE_API_URL;

export async function peticionAPI(endpoint, opciones = {}) {

    const token = sessionStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json",
        ...opciones.headers
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const respuesta = await fetch(
        `${API_URL}${endpoint}`,
        {
            ...opciones,
            headers
        }
    );

    const datos = await respuesta.json();

    if (!respuesta.ok) {

        if (
            respuesta.status === 401 &&
            endpoint !== "/usuarios/login"
        ) {
            sessionStorage.removeItem("token");
            window.dispatchEvent(new Event("sesion-expirada"));
        }

        const error = new Error(
            datos.mensaje || "Error al realizar la petición"
        );

        error.status = respuesta.status;

        throw error;
    }

    return datos;
}