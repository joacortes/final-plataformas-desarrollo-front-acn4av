import { useState, useEffect } from "react";

import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import AseguradoItem from "../components/AseguradoItem";

import {
    listarAsegurados,
    crearAsegurado,
    eliminarAsegurado as eliminarAseguradoAPI
} from "../services/aseguradoService";

export default function Asegurados() {

    const [asegurados, setAsegurados] = useState([]);

    const [nombre, setNombre] = useState("");
    const [dni, setDni] = useState("");
    const [email, setEmail] = useState("");
    const [telefono, setTelefono] = useState("");
    const [domicilio, setDomicilio] = useState("");

    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    const [cargando, setCargando] = useState(true);
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {

        async function cargarAsegurados() {

            try {
                const datos = await listarAsegurados();
                setAsegurados(datos);

            } catch (error) {
                setError(error.message);

            } finally {
                setCargando(false);
            }
        }

        cargarAsegurados();

    }, []);

    const agregarAsegurado = async (e) => {

        e.preventDefault();

        setMensaje("");
        setError("");
        setEnviando(true);

        try {

            const nuevoAsegurado = {
                nombre,
                dni,
                email,
                telefono,
                domicilio
            };

            const respuesta = await crearAsegurado(nuevoAsegurado);

            setAsegurados(aseguradosActuales => [
                ...aseguradosActuales,
                respuesta.asegurado
            ]);

            setMensaje(respuesta.mensaje);

            setNombre("");
            setDni("");
            setEmail("");
            setTelefono("");
            setDomicilio("");

        } catch (error) {
            setError(error.message);

        } finally {
            setEnviando(false);
        }
    };

    const eliminarAsegurado = async (id) => {

        setMensaje("");
        setError("");

        if (!window.confirm("¿Desea desactivar este asegurado?")) {
            return;
        }

        try {

            const respuesta = await eliminarAseguradoAPI(id);

            setAsegurados(aseguradosActuales =>
                aseguradosActuales.filter(
                    asegurado => asegurado.id !== id
                )
            );

            setMensaje(respuesta.mensaje);

        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <>
            <h1 className="mb-4">Asegurados</h1>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {mensaje && (
                <div className="alert alert-success">
                    {mensaje}
                </div>
            )}

            <form onSubmit={agregarAsegurado} className="mb-4 management-form">

                <h2>Nuevo asegurado</h2>

                <div className="mb-3">
                    <label className="form-label">Nombre</label>

                    <input
                        type="text"
                        className="form-control"
                        value={nombre}
                        onChange={e => setNombre(e.target.value)}
                        maxLength={100}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">DNI</label>

                    <input
                        type="text"
                        className="form-control"
                        value={dni}
                        onChange={e => setDni(e.target.value)}
                        inputMode="numeric"
                        pattern="[0-9]{7,8}"
                        maxLength={8}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Email</label>

                    <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        maxLength={150}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Teléfono</label>

                    <input
                        type="tel"
                        className="form-control"
                        value={telefono}
                        onChange={e => setTelefono(e.target.value)}
                        maxLength={30}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Domicilio</label>

                    <input
                        type="text"
                        className="form-control"
                        value={domicilio}
                        onChange={e => setDomicilio(e.target.value)}
                        maxLength={200}
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={enviando || cargando}
                >
                    {enviando
                        ? "Registrando asegurado..."
                        : "Agregar asegurado"}
                </button>

            </form>

            {cargando ? (

                <p>Cargando asegurados...</p>

            ) : (

                <Row>

                    {asegurados.length === 0 ? (

                        <div className="alert alert-info">
                            No hay asegurados registrados.
                        </div>

                    ) : (

                        asegurados.map(asegurado => (

                            <Col
                                md={6}
                                lg={4}
                                key={asegurado.id}
                            >
                                <AseguradoItem
                                    id={asegurado.id}
                                    nombre={asegurado.nombre}
                                    dni={asegurado.dni}
                                    email={asegurado.email}
                                    telefono={asegurado.telefono}
                                    domicilio={asegurado.domicilio}
                                    eliminarAsegurado={eliminarAsegurado}
                                />
                            </Col>

                        ))

                    )}

                </Row>

            )}

        </>
    );
}