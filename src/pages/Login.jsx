import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Alert } from "react-bootstrap";

import {
    ShieldCheck,
    Mail,
    LockKeyhole,
    ArrowRight,
    Eye,
    EyeOff,
    CheckCircle2
} from "lucide-react";

import { useAuth } from "../contexts/AuthContext";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [error, setError] = useState("");
    const [enviando, setEnviando] = useState(false);

    const { login } = useAuth();

    const navigate = useNavigate();

    async function iniciarSesion(e) {

        e.preventDefault();

        setError("");
        setEnviando(true);

        try {

            const usuario = await login(email, password);

            if (usuario.debeCambiarPassword) {
                navigate("/cambiar-password", { replace: true });
            } else {
                navigate("/dashboard", { replace: true });
            }

        } catch (error) {

            setError(error.message);

        } finally {

            setEnviando(false);

        }
    }

    return (

        <div className="login-container">

            <div className="login-presentation">

                <div className="login-brand-icon">
                    <ShieldCheck size={40} />
                </div>

                <span className="login-eyebrow">
                    PLATAFORMA DE GESTIÓN
                </span>

                <h1>
                    SegurosApp
                </h1>

                <p className="login-description">
                    Toda tu gestión de seguros en un único lugar.
                    Simple, organizada y segura.
                </p>

                <div className="login-features">

                    <div>
                        <CheckCircle2 size={20} />
                        Gestión integral de asegurados
                    </div>

                    <div>
                        <CheckCircle2 size={20} />
                        Emisión y administración de pólizas
                    </div>

                    <div>
                        <CheckCircle2 size={20} />
                        Indicadores de primas y comisiones
                    </div>

                    <div>
                        <CheckCircle2 size={20} />
                        Acceso seguro según tu perfil
                    </div>

                </div>

                <div className="login-footer">
                    SegurosApp | Sistema de gestión de seguros
                </div>

            </div>

            <div className="login-form-panel">

                <div className="login-form-content">

                    <span className="auth-eyebrow">
                        ACCESO AL SISTEMA
                    </span>

                    <h2 className="login-title">
                        Iniciar sesión
                    </h2>

                    <p className="text-secondary mb-4">
                        Ingresá tus credenciales para continuar.
                    </p>

                    {error && (
                        <Alert variant="danger">
                            {error}
                        </Alert>
                    )}

                    <Form
                        onSubmit={iniciarSesion}
                        className="auth-form"
                    >

                        <Form.Group
                            className="mb-4"
                            controlId="loginEmail"
                        >

                            <Form.Label>
                                Correo electrónico
                            </Form.Label>

                            <div className="auth-input">

                                <Mail
                                    size={19}
                                    className="auth-input-icon"
                                />

                                <Form.Control
                                    type="email"
                                    placeholder="nombre@empresa.com"
                                    value={email}
                                    onChange={e =>
                                        setEmail(e.target.value)
                                    }
                                    autoComplete="username"
                                    required
                                />

                            </div>

                        </Form.Group>

                        <Form.Group
                            className="mb-4"
                            controlId="loginPassword"
                        >

                            <Form.Label>
                                Contraseña
                            </Form.Label>

                            <div className="auth-input">

                                <LockKeyhole
                                    size={19}
                                    className="auth-input-icon"
                                />

                                <Form.Control
                                    type={
                                        mostrarPassword
                                            ? "text"
                                            : "password"
                                    }
                                    className="password-input"
                                    placeholder="Ingresá tu contraseña"
                                    value={password}
                                    onChange={e =>
                                        setPassword(e.target.value)
                                    }
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    aria-label={
                                        mostrarPassword
                                            ? "Ocultar contraseña"
                                            : "Mostrar contraseña"
                                    }
                                    onClick={() =>
                                        setMostrarPassword(
                                            !mostrarPassword
                                        )
                                    }
                                >
                                    {mostrarPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />}
                                </button>

                            </div>

                        </Form.Group>

                        <Button
                            type="submit"
                            variant="primary"
                            className="w-100 auth-submit"
                            disabled={enviando}
                        >

                            {enviando ? (

                                "Ingresando..."

                            ) : (

                                <>
                                    Iniciar sesión
                                    <ArrowRight size={19} />
                                </>

                            )}

                        </Button>

                    </Form>

                    <div className="auth-security">

                        <ShieldCheck size={17} />

                        Acceso protegido mediante autenticación segura.

                    </div>

                </div>

            </div>

        </div>

    );
}