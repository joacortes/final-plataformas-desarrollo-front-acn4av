import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function RoleRoute({ children, rolPermitido }) {

    const { usuario, isLogueado, cargando } = useAuth();

    if (cargando) {
        return <p>Cargando sesión...</p>;
    }

    if (!isLogueado) {
        return <Navigate to="/login" replace />;
    }

    if (usuario.debeCambiarPassword) {
        return <Navigate to="/cambiar-password" replace />;
    }

    if (usuario.rol !== rolPermitido) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}