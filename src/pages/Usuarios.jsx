import { useState, useEffect } from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import UsuarioItem from "../components/UsuarioItem";
import { useAuth } from "../contexts/AuthContext";

import {
    listarUsuarios,
    crearUsuario,
    eliminarUsuario as eliminarUsuarioAPI
} from "../services/usuarioService";

export default function Usuarios() {

    const { usuario } = useAuth();

    const [usuarios, setUsuarios] = useState([]);
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [rol, setRol] = useState("productor");

    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [passwordTemporal, setPasswordTemporal] = useState("");

    const [cargando, setCargando] = useState(true);
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {

        async function cargarUsuarios() {

            try {
                const datos = await listarUsuarios();
                setUsuarios(datos);

            } catch (error) {
                setError(error.message);

            } finally {
                setCargando(false);
            }
        }

        cargarUsuarios();

    }, []);

    const agregarUsuario = async (e) => {

        e.preventDefault();

        setMensaje("");
        setError("");
        setPasswordTemporal("");
        setEnviando(true);

        try {

            const nuevoUsuario = {
                nombre,
                email,
                rol
            };

            const respuesta = await crearUsuario(nuevoUsuario);

            setUsuarios(usuariosActuales => [
                ...usuariosActuales,
                respuesta.usuario
            ]);

            setMensaje(respuesta.mensaje);
            setPasswordTemporal(respuesta.passwordTemporal);

            setNombre("");
            setEmail("");
            setRol("productor");

        } catch (error) {
            setError(error.message);

        } finally {
            setEnviando(false);
        }
    };

    const eliminarUsuario = async (id) => {

        setMensaje("");
        setError("");

        if (usuario.id === id) {
            setError("No podés eliminar tu propio usuario");
            return;
        }

        if (!window.confirm("¿Desea desactivar este usuario?")) {
            return;
        }

        try {

            const respuesta = await eliminarUsuarioAPI(id);

            setUsuarios(usuariosActuales =>
                usuariosActuales.filter(
                    usuarioItem => usuarioItem.id !== id
                )
            );

            setMensaje(respuesta.mensaje);

        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <>
            <h1 className="mb-4">
                Usuarios
            </h1>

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

            {passwordTemporal && (
                <div className="alert alert-warning">

                    <h5>Contraseña temporal generada</h5>

                    <p>
                        Entregue esta contraseña al nuevo usuario.
                        Deberá modificarla en su primer inicio de sesión.
                    </p>

                    <p className="font-monospace fw-bold text-break">
                        {passwordTemporal}
                    </p>

                    <p className="mb-3">
                        Esta contraseña no podrá consultarse nuevamente.
                    </p>

                    <button
                        type="button"
                        className="btn btn-outline-dark btn-sm"
                        onClick={() => setPasswordTemporal("")}
                    >
                        Ocultar contraseña
                    </button>

                </div>
            )}

            <form
                onSubmit={agregarUsuario}
                className="mb-5"
            >

                <h2>Nuevo usuario</h2>

                <div className="mb-3">

                    <label className="form-label">
                        Nombre
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        value={nombre}
                        onChange={(e) =>
                            setNombre(e.target.value)
                        }
                        required
                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Email
                    </label>

                    <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Rol
                    </label>

                    <select
                        className="form-select"
                        value={rol}
                        onChange={(e) =>
                            setRol(e.target.value)
                        }
                    >

                        <option value="productor">
                            Productor
                        </option>

                        <option value="admin">
                            Administrador
                        </option>

                    </select>

                </div>

                <div className="alert alert-info">
                    El sistema generará automáticamente una
                    contraseña temporal para el nuevo usuario.
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={enviando || cargando}
                >
                    {enviando
                        ? "Creando usuario..."
                        : "Agregar usuario"}
                </button>

            </form>

            {cargando ? (

                <p>Cargando usuarios...</p>

            ) : (

                <Row>

                    {usuarios.length === 0 ? (

                        <div className="alert alert-info">
                            No hay usuarios registrados.
                        </div>

                    ) : (

                        usuarios.map((usuarioItem) => (

                            <Col
                                md={6}
                                lg={4}
                                key={usuarioItem.id}
                            >
                                <UsuarioItem
                                    id={usuarioItem.id}
                                    nombre={usuarioItem.nombre}
                                    email={usuarioItem.email}
                                    rol={usuarioItem.rol}
                                    eliminarUsuario={eliminarUsuario}
                                />
                            </Col>

                        ))

                    )}

                </Row>

            )}

        </>
    );

}