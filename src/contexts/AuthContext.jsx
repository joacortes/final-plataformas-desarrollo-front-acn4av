import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import {
    iniciarSesion,
    obtenerPerfil,
    cambiarPassword as cambiarPasswordAPI
} from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);

    const isLogueado = usuario !== null;

    useEffect(() => {

        const cerrarSesion = () => {
            sessionStorage.removeItem("token");
            setUsuario(null);
        };

        window.addEventListener(
            "sesion-expirada",
            cerrarSesion
        );

        async function recuperarSesion() {
            try {
                const token = sessionStorage.getItem("token");

                if (token) {
                    const perfil = await obtenerPerfil();
                    setUsuario(perfil);
                }

            } catch (error) {
                cerrarSesion();

            } finally {
                setCargando(false);
            }
        }

        recuperarSesion();

        return () => {
            window.removeEventListener(
                "sesion-expirada",
                cerrarSesion
            );
        };

    }, []);

    async function login(email, password) {

        const respuesta = await iniciarSesion(email, password);

        sessionStorage.setItem("token", respuesta.token);

        setUsuario(respuesta.usuario);

        return respuesta.usuario;
    }

    function logout() {
        sessionStorage.removeItem("token");
        setUsuario(null);
    }

    async function cambiarPassword(passwordActual, passwordNueva) {

        await cambiarPasswordAPI(
            passwordActual,
            passwordNueva
        );

        setUsuario(usuarioActual => ({
            ...usuarioActual,
            debeCambiarPassword: false
        }));
    }

    return (
        <AuthContext.Provider value={{
            usuario,
            isLogueado,
            cargando,
            login,
            logout,
            cambiarPassword
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}