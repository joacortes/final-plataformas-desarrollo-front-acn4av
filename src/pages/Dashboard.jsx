import { useState, useEffect } from "react";

import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import { useAuth } from "../contexts/AuthContext";
import { obtenerResumen } from "../services/dashboardService";

export default function Dashboard() {

    const { usuario } = useAuth();

    const [resumen, setResumen] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function cargarResumen() {

            try {

                const datos = await obtenerResumen();
                setResumen(datos);

            } catch (error) {

                setError(error.message);

            } finally {

                setCargando(false);

            }
        }

        cargarResumen();

    }, []);

    const formatearDinero = (valor) => {
        return Number(valor).toLocaleString("es-AR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    return (
        <>

            <h1 className="mb-2">
                Dashboard
            </h1>

            <p className="mb-4">
                Bienvenido, {usuario.nombre}
            </p>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {cargando && (
                <p>Cargando indicadores...</p>
            )}

            {!cargando && resumen && (

                <Row>

                    <Col md={6} lg={4}>
                        <Card className="mb-3 shadow-sm">
                            <Card.Body>

                                <Card.Title>
                                    Asegurados
                                </Card.Title>

                                <h2>
                                    {resumen.totalAsegurados}
                                </h2>

                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={6} lg={4}>
                        <Card className="mb-3 shadow-sm">
                            <Card.Body>

                                <Card.Title>
                                    Pólizas activas
                                </Card.Title>

                                <h2>
                                    {resumen.polizasActivas}
                                </h2>

                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={6} lg={4}>
                        <Card className="mb-3 shadow-sm">
                            <Card.Body>

                                <Card.Title>
                                    Pólizas anuladas
                                </Card.Title>

                                <h2>
                                    {resumen.polizasAnuladas}
                                </h2>

                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={6} lg={6}>
                        <Card className="mb-3 shadow-sm">
                            <Card.Body>

                                <Card.Title>
                                    Prima total
                                </Card.Title>

                                <h2>
                                    ${formatearDinero(
                                        resumen.primaTotal
                                    )}
                                </h2>

                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={6} lg={6}>
                        <Card className="mb-3 shadow-sm">
                            <Card.Body>

                                <Card.Title>
                                    Comisiones totales
                                </Card.Title>

                                <h2>
                                    ${formatearDinero(
                                        resumen.comisionesTotales
                                    )}
                                </h2>

                            </Card.Body>
                        </Card>
                    </Col>

                </Row>

            )}

        </>
    );
}