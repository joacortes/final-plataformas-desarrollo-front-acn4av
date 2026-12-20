import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";

import {
    Link,
    NavLink,
    useNavigate
} from "react-router-dom";

import {
    ShieldCheck,
    LayoutDashboard,
    Users,
    FileText,
    UserCog,
    LogOut,
    LockKeyhole
} from "lucide-react";

import { useAuth } from "../contexts/AuthContext";

export default function Menu() {

    const {
        isLogueado,
        usuario,
        logout,
        cargando
    } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    if (cargando) {
        return null;
    }

    if (!isLogueado) {

        return (

            <Navbar
                className="public-navbar"
                data-bs-theme="dark"
                expand="lg"
            >

                <Container>

                    <Navbar.Brand
                        as={Link}
                        to="/"
                        className="public-brand"
                    >
                        <ShieldCheck size={28} />
                        SegurosApp
                    </Navbar.Brand>

                    <Navbar.Toggle
                        aria-controls="menu-publico"
                    />

                    <Navbar.Collapse id="menu-publico">

                        <Nav className="ms-auto">

                            <Nav.Link as={Link} to="/">
                                Inicio
                            </Nav.Link>

                            <Button
                                as={Link}
                                to="/login"
                                variant="primary"
                                className="ms-lg-3"
                            >
                                Iniciar sesión
                            </Button>

                        </Nav>

                    </Navbar.Collapse>

                </Container>

            </Navbar>

        );
    }

    return (

        <aside className="sidebar">

            <Link
                to={
                    usuario.debeCambiarPassword
                        ? "/cambiar-password"
                        : "/dashboard"
                }
                className="sidebar-brand"
            >

                <div className="sidebar-brand-icon">
                    <ShieldCheck size={26} />
                </div>

                <div>

                    <div className="sidebar-brand-name">
                        SegurosApp
                    </div>

                    <div className="sidebar-brand-description">
                        Gestión integral de seguros
                    </div>

                </div>

            </Link>

            <div className="sidebar-section">
                MENÚ PRINCIPAL
            </div>

            <nav className="sidebar-nav">

                {usuario.debeCambiarPassword ? (

                    <NavLink
                        to="/cambiar-password"
                        className="sidebar-link"
                    >
                        <LockKeyhole size={20} />
                        Cambiar contraseña
                    </NavLink>

                ) : (

                    <>

                        <NavLink
                            to="/dashboard"
                            className="sidebar-link"
                        >
                            <LayoutDashboard size={20} />
                            Dashboard
                        </NavLink>

                        <NavLink
                            to="/asegurados"
                            className="sidebar-link"
                        >
                            <Users size={20} />
                            Asegurados
                        </NavLink>

                        <NavLink
                            to="/polizas"
                            className="sidebar-link"
                        >
                            <FileText size={20} />
                            Pólizas
                        </NavLink>

                        {usuario.rol === "admin" && (

                            <NavLink
                                to="/usuarios"
                                className="sidebar-link"
                            >
                                <UserCog size={20} />
                                Usuarios
                            </NavLink>

                        )}

                    </>

                )}

            </nav>

            <div className="sidebar-footer">

                <div className="sidebar-user">

                    <div className="sidebar-avatar">
                        {usuario.nombre.charAt(0).toUpperCase()}
                    </div>

                    <div>

                        <div className="sidebar-user-name">
                            {usuario.nombre}
                        </div>

                        <div className="sidebar-user-role">

                            {usuario.rol === "admin"
                                ? "Administrador"
                                : "Productor"}

                        </div>

                    </div>

                </div>

                <button
                    type="button"
                    className="sidebar-logout"
                    onClick={handleLogout}
                >
                    <LogOut size={18} />
                    Cerrar sesión
                </button>

            </div>

        </aside>

    );
}