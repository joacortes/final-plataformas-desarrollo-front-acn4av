import { useEffect, useState } from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import PolizaItem from "../components/PolizaItem";

import { listarAsegurados } from "../services/aseguradoService";
import { listarCoberturas } from "../services/coberturaService";

import {
    listarPolizas,
    emitirPoliza as emitirPolizaAPI,
    anularPoliza as anularPolizaAPI
} from "../services/polizaService";

export default function Polizas() {

    const [polizas, setPolizas] = useState([]);
    const [asegurados, setAsegurados] = useState([]);
    const [coberturas, setCoberturas] = useState([]);

    const [aseguradoId, setAseguradoId] = useState("");
    const [patente, setPatente] = useState("");
    const [marca, setMarca] = useState("");
    const [modelo, setModelo] = useState("");
    const [anio, setAnio] = useState("");
    const [sumaAsegurada, setSumaAsegurada] = useState("");
    const [coberturaId, setCoberturaId] = useState("");
    const [vigenciaDesde, setVigenciaDesde] = useState("");
    const [vigenciaHasta, setVigenciaHasta] = useState("");
    const [comision, setComision] = useState("");

    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    const [cargando, setCargando] = useState(true);
    const [enviando, setEnviando] = useState(false);
    const [datosCargados, setDatosCargados] = useState(false);

    useEffect(() => {

        async function cargarDatos() {

            try {

                const [
                    datosPolizas,
                    datosAsegurados,
                    datosCoberturas
                ] = await Promise.all([
                    listarPolizas(),
                    listarAsegurados(),
                    listarCoberturas()
                ]);

                setPolizas(datosPolizas);
                setAsegurados(datosAsegurados);
                setCoberturas(datosCoberturas);
                setDatosCargados(true);

            } catch (error) {
                setError(error.message);

            } finally {
                setCargando(false);
            }
        }

        cargarDatos();

    }, []);

    const emitirPoliza = async (e) => {

        e.preventDefault();

        setMensaje("");
        setError("");

        if (vigenciaHasta <= vigenciaDesde) {
            setError(
                "La fecha hasta debe ser posterior a la fecha desde"
            );
            return;
        }

        setEnviando(true);

        try {

            const nuevaPoliza = {
                aseguradoId: Number(aseguradoId),
                coberturaId: Number(coberturaId),
                patente,
                marca,
                modelo,
                anio: Number(anio),
                sumaAsegurada: Number(sumaAsegurada),
                vigenciaDesde,
                vigenciaHasta,
                comision: Number(comision)
            };

            const respuesta = await emitirPolizaAPI(nuevaPoliza);

            setPolizas(polizasActuales => [
                respuesta.poliza,
                ...polizasActuales
            ]);

            setMensaje(respuesta.mensaje);

            setAseguradoId("");
            setPatente("");
            setMarca("");
            setModelo("");
            setAnio("");
            setSumaAsegurada("");
            setCoberturaId("");
            setVigenciaDesde("");
            setVigenciaHasta("");
            setComision("");

        } catch (error) {
            setError(error.message);

        } finally {
            setEnviando(false);
        }
    };

    const anularPoliza = async (id) => {

        setMensaje("");
        setError("");

        if (!window.confirm("¿Desea anular esta póliza?")) {
            return;
        }

        try {

            const respuesta = await anularPolizaAPI(id);

            setPolizas(polizasActuales =>
                polizasActuales.map(poliza =>
                    poliza.id === id
                        ? { ...poliza, estado: "Anulada" }
                        : poliza
                )
            );

            setMensaje(respuesta.mensaje);

        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <>
            <h1 className="mb-4">Pólizas</h1>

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

            <form className="mb-5 management-form" onSubmit={emitirPoliza}>

                <h2 className="mb-3">Nueva póliza</h2>

                <div className="mb-3">

                    <label className="form-label">
                        Asegurado
                    </label>

                    <select
                        className="form-select"
                        value={aseguradoId}
                        onChange={e => setAseguradoId(e.target.value)}
                        required
                    >
                        <option value="">
                            Seleccionar asegurado
                        </option>

                        {asegurados.map(asegurado => (
                            <option
                                key={asegurado.id}
                                value={asegurado.id}
                            >
                                {asegurado.nombre} - DNI {asegurado.dni}
                            </option>
                        ))}
                    </select>

                </div>

                <h3 className="mt-4">Vehículo</h3>

                <div className="mb-3">

                    <label className="form-label">
                        Patente
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        value={patente}
                        onChange={e =>
                            setPatente(e.target.value.toUpperCase())
                        }
                        maxLength={15}
                        required
                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Marca
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        value={marca}
                        onChange={e => setMarca(e.target.value)}
                        maxLength={50}
                        required
                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Modelo
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        value={modelo}
                        onChange={e => setModelo(e.target.value)}
                        maxLength={100}
                        required
                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Año
                    </label>

                    <input
                        type="number"
                        className="form-control"
                        value={anio}
                        onChange={e => setAnio(e.target.value)}
                        min="1900"
                        max={new Date().getFullYear() + 1}
                        required
                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Suma asegurada
                    </label>

                    <input
                        type="number"
                        className="form-control"
                        value={sumaAsegurada}
                        onChange={e => setSumaAsegurada(e.target.value)}
                        min="0.01"
                        max="9999999999999.99"
                        step="0.01"
                        required
                    />

                </div>

                <h3 className="mt-4">Cobertura y vigencia</h3>

                <div className="mb-3">

                    <label className="form-label">
                        Cobertura
                    </label>

                    <select
                        className="form-select"
                        value={coberturaId}
                        onChange={e => setCoberturaId(e.target.value)}
                        required
                    >
                        <option value="">
                            Seleccionar cobertura
                        </option>

                        {coberturas.map(cobertura => (
                            <option
                                key={cobertura.id}
                                value={cobertura.id}
                            >
                                {cobertura.nombre} - {cobertura.tasa}‰
                            </option>
                        ))}

                    </select>

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Vigencia desde
                    </label>

                    <input
                        type="date"
                        className="form-control"
                        value={vigenciaDesde}
                        onChange={e => setVigenciaDesde(e.target.value)}
                        required
                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Vigencia hasta
                    </label>

                    <input
                        type="date"
                        className="form-control"
                        value={vigenciaHasta}
                        onChange={e => setVigenciaHasta(e.target.value)}
                        required
                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Comisión %
                    </label>

                    <input
                        type="number"
                        className="form-control"
                        value={comision}
                        onChange={e => setComision(e.target.value)}
                        min="0"
                        max="100"
                        step="0.01"
                        required
                    />

                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={
                        enviando ||
                        cargando ||
                        !datosCargados ||
                        asegurados.length === 0 ||
                        coberturas.length === 0
                    }
                >
                    {enviando
                        ? "Emitiendo póliza..."
                        : "Emitir póliza"}
                </button>

            </form>

            <h2 className="mb-4">Pólizas emitidas</h2>

            {cargando ? (

                <p>Cargando pólizas...</p>

            ) : datosCargados && (

                <Row>

                    {polizas.length === 0 ? (

                        <div className="alert alert-info">
                            No hay pólizas emitidas para mostrar.
                        </div>

                    ) : (

                        polizas.map(poliza => (

                            <Col
                                md={6}
                                lg={4}
                                key={poliza.id}
                            >
                                <PolizaItem
                                    id={poliza.id}
                                    numero={poliza.numero}
                                    asegurado={poliza.asegurado}
                                    productorNombre={poliza.productorNombre}
                                    ramo={poliza.ramo}
                                    patente={poliza.patente}
                                    marca={poliza.marca}
                                    modelo={poliza.modelo}
                                    anio={poliza.anio}
                                    sumaAsegurada={poliza.sumaAsegurada}
                                    cobertura={poliza.cobertura}
                                    tasa={poliza.tasa}
                                    vigenciaDesde={poliza.vigenciaDesde}
                                    vigenciaHasta={poliza.vigenciaHasta}
                                    prima={poliza.prima}
                                    comision={poliza.comision}
                                    importeComision={poliza.importeComision}
                                    estado={poliza.estado}
                                    anularPoliza={anularPoliza}
                                />
                            </Col>

                        ))

                    )}

                </Row>

            )}

        </>
    );
}