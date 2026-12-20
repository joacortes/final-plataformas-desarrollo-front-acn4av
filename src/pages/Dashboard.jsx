import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import {
    Users,
    FileCheck,
    FileX,
    Wallet,
    TrendingUp,
    ArrowRight,
    FilePlus,
    UserPlus
} from "lucide-react";

import { useAuth } from "../contexts/AuthContext";
import { obtenerResumen } from "../services/dashboardService";

function Indicador({ titulo, valor, icono: Icono, color, descripcion }) {

    return (
        <Card className="dashboard-indicator h-100">

            <Card.Body>

                <div className="indicator-header">

                    <span className="indicator-title">
                        {titulo}
                    </span>

                    <div className={`indicator-icon ${color}`}>
                        <Icono size={24} />
                    </div>

                </div>

                <div className="indicator-value">
                    {valor}
                </div>

                <div className="indicator-description">
                    {descripcion}
                </div>

            </Card.Body>

        </Card>
    );
}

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
            style: "currency",
            currency: "ARS",
            minimumFractionDigits: 2
        });

    };

    return (
        <>

            <div className="dashboard-welcome">

                <div>

                    <span className="dashboard-eyebrow">
                        PANEL DE CONTROL
                    </span>

                    <h1>
                        Bienvenido, {usuario.nombre}
                    </h1>

                    <p>
                        Consultá los principales indicadores
                        de tu gestión de seguros.
                    </p>

                </div>

                <span className="dashboard-role">
                    {usuario.rol === "admin"
                        ? "Administrador"
                        : "Productor"}
                </span>

            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {cargando && (
                <p>Cargando indicadores...</p>
            )}

            {!cargando && resumen && (

                <>

                    <h2 className="dashboard-section-title">
                        Resumen de gestión
                    </h2>

                    <Row className="g-4 mb-4">

                        <Col md={6} lg={4}>

                            <Indicador
                                titulo="Asegurados"
                                valor={resumen.totalAsegurados}
                                icono={Users}
                                color="indicator-blue"
                                descripcion="Asegurados activos registrados"
                            />

                        </Col>

                        <Col md={6} lg={4}>

                            <Indicador
                                titulo="Pólizas activas"
                                valor={resumen.polizasActivas}
                                icono={FileCheck}
                                color="indicator-green"
                                descripcion="Pólizas en estado activo"
                            />

                        </Col>

                        <Col md={6} lg={4}>

                            <Indicador
                                titulo="Pólizas anuladas"
                                valor={resumen.polizasAnuladas}
                                icono={FileX}
                                color="indicator-red"
                                descripcion="Historial de anulaciones"
                            />

                        </Col>

                        <Col md={6}>

                            <Indicador
                                titulo="Prima total"
                                valor={formatearDinero(resumen.primaTotal)}
                                icono={Wallet}
                                color="indicator-blue"
                                descripcion="Prima de pólizas activas"
                            />

                        </Col>

                        <Col md={6}>

                            <Indicador
                                titulo="Comisiones totales"
                                valor={formatearDinero(resumen.comisionesTotales)}
                                icono={TrendingUp}
                                color="indicator-purple"
                                descripcion="Comisiones de pólizas activas"
                            />

                        </Col>

                    </Row>

                    <h2 className="dashboard-section-title">
                        Accesos rápidos
                    </h2>

                    <Row className="g-4">

                        <Col md={6}>

                            <Link
                                to="/asegurados"
                                className="quick-action"
                            >

                                <div className="quick-action-icon">
                                    <UserPlus size={24} />
                                </div>

                                <div className="quick-action-text">

                                    <strong>Nuevo asegurado</strong>

                                    <span>
                                        Registrar y gestionar asegurados
                                    </span>

                                </div>

                                <ArrowRight size={20} />

                            </Link>

                        </Col>

                        <Col md={6}>

                            <Link
                                to="/polizas"
                                className="quick-action"
                            >

                                <div className="quick-action-icon">
                                    <FilePlus size={24} />
                                </div>

                                <div className="quick-action-text">

                                    <strong>Emitir póliza</strong>

                                    <span>
                                        Gestionar pólizas de seguros
                                    </span>

                                </div>

                                <ArrowRight size={20} />

                            </Link>

                        </Col>

                    </Row>

                </>

            )}

        </>
    );
}