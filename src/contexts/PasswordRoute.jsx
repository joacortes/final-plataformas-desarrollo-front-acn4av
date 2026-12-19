import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function PasswordRoute({ children }) {

    const { usuario, isLogueado, cargando } = useAuth();

    if (cargando) {
        return <p>Cargando sesión...</p>;
    }

    if (!isLogueado) {
        return <Navigate to="/login" replace />;
    }

    if (!usuario.debeCambiarPassword) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}