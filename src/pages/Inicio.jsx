import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import { Link } from "react-router-dom";

import {
    ShieldCheck,
    Users,
    FileText,
    LayoutDashboard,
    ArrowRight,
    LockKeyhole
} from "lucide-react";

import { useAuth } from "../contexts/AuthContext";

function Funcionalidad({ icono: Icono, titulo, descripcion }) {

    return (

        <Card className="home-feature h-100">

            <Card.Body>

                <div className="home-feature-icon">
                    <Icono size={28} />
                </div>

                <h3>{titulo}</h3>

                <p>{descripcion}</p>

            </Card.Body>

        </Card>

    );
}

export default function Inicio() {

    const { isLogueado, usuario } = useAuth();

    const destino = !isLogueado
        ? "/login"
        : usuario.debeCambiarPassword
            ? "/cambiar-password"
            : "/dashboard";

    return (

        <>

            <section className="home-hero">

                <div className="home-hero-content">

                    <span className="home-eyebrow">
                        GESTIÓN INTEGRAL DE SEGUROS
                    </span>

                    <h1>
                        Tu gestión de seguros,
                        en un solo lugar.
                    </h1>

                    <p>
                        Administrá asegurados, emití pólizas y
                        consultá los principales indicadores
                        de tu actividad desde una plataforma
                        centralizada.
                    </p>

                    <Button
                        as={Link}
                        to={destino}
                        variant="light"
                        className="home-cta"
                    >

                        {isLogueado
                            ? "Ir al sistema"
                            : "Ingresar al sistema"}

                        <ArrowRight size={20} />

                    </Button>

                </div>

                <div className="home-hero-visual">
                    <ShieldCheck size={180} strokeWidth={1.2} />
                </div>

            </section>

            <section className="home-features">

                <div className="text-center mb-4">

                    <span className="auth-eyebrow">
                        FUNCIONALIDADES
                    </span>

                    <h2 className="mt-2">
                        Todo lo que necesitás para gestionar seguros
                    </h2>

                    <p className="text-secondary">
                        Una plataforma para administradores y productores.
                    </p>

                </div>

                <Row className="g-4">

                    <Col md={6} lg={4}>

                        <Funcionalidad
                            icono={Users}
                            titulo="Gestión de asegurados"
                            descripcion="Registrá, consultá y administrá la información de tus asegurados de manera centralizada."
                        />

                    </Col>

                    <Col md={6} lg={4}>

                        <Funcionalidad
                            icono={FileText}
                            titulo="Administración de pólizas"
                            descripcion="Emití pólizas de automotor y consultá coberturas, vigencias, primas, comisiones y estados."
                        />

                    </Col>

                    <Col md={6} lg={4}>

                        <Funcionalidad
                            icono={LayoutDashboard}
                            titulo="Indicadores de gestión"
                            descripcion="Visualizá los principales indicadores de asegurados, pólizas, primas y comisiones."
                        />

                    </Col>

                </Row>

            </section>

            <section className="home-security">

                <div className="home-security-icon">
                    <LockKeyhole size={28} />
                </div>

                <div>

                    <h3>Seguridad y control de acceso</h3>

                    <p>
                        Autenticación de usuarios, permisos según
                        el perfil y protección de las operaciones
                        del sistema.
                    </p>

                </div>

            </section>

            <footer className="home-footer">
                SegurosApp | Sistema de Gestión de Seguros
            </footer>

        </>

    );
}