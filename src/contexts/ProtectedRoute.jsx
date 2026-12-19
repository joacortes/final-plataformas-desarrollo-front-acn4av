import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children }) {

    const { isLogueado, usuario, cargando } = useAuth();

    if (cargando) {
        return <p>Cargando sesión...</p>;
    }

    if (!isLogueado) {
        return <Navigate to="/login" replace />;
    }

    if (usuario.debeCambiarPassword) {
        return <Navigate to="/cambiar-password" replace />;
    }

    return children;
}