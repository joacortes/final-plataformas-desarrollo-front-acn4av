import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

export default function AseguradoItem({
    id,
    nombre,
    dni,
    email,
    telefono,
    domicilio,
    eliminarAsegurado
}) {

    return (
        <Card className="mb-3">

            <Card.Body>

                <Card.Title>{nombre}</Card.Title>

                <Card.Text>
                    DNI: {dni}
                </Card.Text>

                <Card.Text>
                    Email: {email || "Sin informar"}
                </Card.Text>

                <Card.Text>
                    Teléfono: {telefono || "Sin informar"}
                </Card.Text>

                <Card.Text>
                    Domicilio: {domicilio || "Sin informar"}
                </Card.Text>

                <Button
                    variant="outline-danger"
                    onClick={() => eliminarAsegurado(id)}
                >
                    Desactivar
                </Button>

            </Card.Body>

        </Card>
    );
}