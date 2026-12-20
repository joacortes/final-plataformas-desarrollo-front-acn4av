import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Alert, Card } from "react-bootstrap";
import { useAuth } from "../contexts/AuthContext";
import {
    ShieldCheck,
    LockKeyhole
} from "lucide-react";

export default function CambiarPassword() {

    const [passwordActual, setPasswordActual] = useState("");
    const [passwordNueva, setPasswordNueva] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");
    const [error, setError] = useState("");
    const [enviando, setEnviando] = useState(false);

    const { cambiarPassword } = useAuth();

    const navigate = useNavigate();

    async function guardarPassword(e) {
        e.preventDefault();

        setError("");

        if (passwordNueva !== confirmarPassword) {
            setError("Las contraseñas no coinciden");
            return;
        }

        if (passwordNueva.length < 8) {
            setError("La contraseña debe tener al menos 8 caracteres");
            return;
        }

        setEnviando(true);

        try {
            await cambiarPassword(
                passwordActual,
                passwordNueva
            );

            navigate("/dashboard", { replace: true });

        } catch (error) {
            setError(error.message);

        } finally {
            setEnviando(false);
        }
    }

    return (
        <Card
            className="mx-auto mt-5 shadow-sm"
            style={{ maxWidth: "500px" }}
        >
            <Card.Body className="p-4">

                <div className="password-header">

                    <div className="password-header-icon">
                        <ShieldCheck size={32} />
                    </div>

                    <span className="auth-eyebrow">
                        SEGURIDAD DE LA CUENTA
                    </span>

                    <h2 className="mt-2">
                        Cambiar contraseña
                    </h2>

                    <p className="text-secondary">
                        Configurá tu contraseña personal para comenzar
                        a utilizar SegurosApp.
                    </p>

                </div>

                <Alert variant="warning">
                    Por seguridad, debe cambiar su contraseña
                    temporal antes de ingresar al sistema.
                </Alert>

                {error && (
                    <Alert variant="danger">
                        {error}
                    </Alert>
                )}

                <Form onSubmit={guardarPassword}>

                    <Form.Group className="mb-3">
                        <Form.Label>Contraseña actual</Form.Label>

                        <Form.Control
                            type="password"
                            value={passwordActual}
                            onChange={e =>
                                setPasswordActual(e.target.value)
                            }
                            autoComplete="current-password"
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Nueva contraseña</Form.Label>

                        <Form.Control
                            type="password"
                            value={passwordNueva}
                            onChange={e =>
                                setPasswordNueva(e.target.value)
                            }
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Confirmar contraseña</Form.Label>

                        <Form.Control
                            type="password"
                            value={confirmarPassword}
                            onChange={e =>
                                setConfirmarPassword(e.target.value)
                            }
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />
                    </Form.Group>

                    <Button
                        type="submit"
                        className="w-100 auth-submit"
                        disabled={enviando}
                    >

                        <LockKeyhole size={18} />

                        {enviando
                            ? "Guardando..."
                            : "Cambiar contraseña"}

                    </Button>

                </Form>

            </Card.Body>
        </Card>
    );
}