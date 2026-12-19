import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Alert, Card } from "react-bootstrap";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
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
                navigate("/cambiar-password");
            } else {
                navigate("/dashboard");
            }

        } catch (error) {
            setError(error.message);

        } finally {
            setEnviando(false);
        }
    }

    return (
        <Card
            className="mx-auto mt-5 shadow-sm"
            style={{ maxWidth: "450px" }}
        >
            <Card.Body className="p-4">

                <h2 className="text-center mb-4">
                    Iniciar sesión
                </h2>

                {error && (
                    <Alert variant="danger">
                        {error}
                    </Alert>
                )}

                <Form onSubmit={iniciarSesion}>

                    <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>

                        <Form.Control
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Contraseña</Form.Label>

                        <Form.Control
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <Button
                        type="submit"
                        variant="primary"
                        className="w-100"
                        disabled={enviando}
                    >
                        {enviando ? "Ingresando..." : "Ingresar"}
                    </Button>

                </Form>

            </Card.Body>
        </Card>
    );
}