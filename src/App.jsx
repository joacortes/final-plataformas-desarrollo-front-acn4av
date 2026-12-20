import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Inicio from "./pages/Inicio";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Asegurados from "./pages/Asegurados";
import Polizas from "./pages/Polizas";
import Usuarios from "./pages/Usuarios";
import CambiarPassword from "./pages/CambiarPassword";

import Menu from "./components/Menu";

import {
    AuthProvider,
    useAuth
} from "./contexts/AuthContext";

import ProtectedRoute from "./contexts/ProtectedRoute";
import RoleRoute from "./contexts/RoleRoute";
import PasswordRoute from "./contexts/PasswordRoute";

function AppLayout() {

    const { isLogueado, cargando } = useAuth();

    if (cargando) {

        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">

                <div
                    className="spinner-border text-primary"
                    role="status"
                >
                    <span className="visually-hidden">
                        Cargando...
                    </span>
                </div>

            </div>
        );
    }

    return (

        <div className={isLogueado ? "app-layout" : "public-layout"}>

            <Menu />

            <main className={isLogueado ? "app-content" : "public-content"}>

                <Routes>

                    <Route
                        path="/"
                        element={<Inicio />}
                    />

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/cambiar-password"
                        element={
                            <PasswordRoute>
                                <CambiarPassword />
                            </PasswordRoute>
                        }
                    />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/asegurados"
                        element={
                            <ProtectedRoute>
                                <Asegurados />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/polizas"
                        element={
                            <ProtectedRoute>
                                <Polizas />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/usuarios"
                        element={
                            <RoleRoute rolPermitido="admin">
                                <Usuarios />
                            </RoleRoute>
                        }
                    />

                    <Route
                        path="*"
                        element={<h1>Error 404</h1>}
                    />

                </Routes>

            </main>

        </div>

    );
}

function App() {

    return (

        <AuthProvider>

            <BrowserRouter>

                <AppLayout />

            </BrowserRouter>

        </AuthProvider>

    );
}

export default App;