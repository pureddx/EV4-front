export const RutaCard = ({ruta, onEditar, onEliminar}) => {
    const colorEstado = ruta.estado === "Activa" ? "success" : "secondary";

    return (
        <tr>
            <td>{ruta.nombre}</td>
            <td><span className="badge bg-light text-dark border">{ruta.tipoMovilidad}</span></td>
            <td>{ruta.distancia} km</td>
            <td>{ruta.puntoEncuentro}</td>
            <td>{ruta.responsable}</td>
            <td><span className={`badge bg-${colorEstado}`}>{ruta.estado}</span></td>
            <td className="text-end">
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEditar(ruta)}>
                    Editar
                </button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => onEliminar(ruta.id)}>
                    Eliminar
                </button>
            </td>
        </tr>
    )
}