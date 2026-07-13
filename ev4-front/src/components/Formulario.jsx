export const Formulario = ({
    nombre, setNombre,
    tipoMovilidad, setTipoMovilidad,
    distancia, setDistancia,
    puntoEncuentro, setPuntoEncuentro, 
    responsable, setResponsable,
    estado, setEstado,
    idEditar,
    onSubmit
}) => {
    return (
    <form onSubmit={onSubmit}>
        <div className="row g-3">
            <div className="col-md-6">
                <label className="form-label fw-semibold">Nombre de la ruta</label>
                <input 
                    className="form-control"
                    type="text"
                    placeholder="Ej: Ruta Escolar Villa Alemana"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                />
            </div>

            <div className="col-md-3">
                <label className="form-label fw-semibold">Tipo de movilidad</label>
                <select
                    className="form-select"
                    value={tipoMovilidad}
                    onChange={(e) => setTipoMovilidad(e.target.value)}
                >
                    <option value="Bicicleta">Bicicleta</option>
                    <option value="Caminata">Caminata</option>
                    <option value="Carpooling">Carpooling</option>
                </select>
            </div>

            <div className="col-md-3">
                <label className="form-label fw-semibold">Distancia (km)</label>
                <input 
                    className="form-control"
                    type="number"
                    step="0.1"
                    placeholder="Ej: 3.2"
                    value={distancia}
                    onChange={(e) => setDistancia(e.target.value)}
                />
            </div>

            <div className="col-md-6">
                <label className="form-label fw-semibold">Punto de encuentro</label>
                <input
                    className="form-control"
                    type="text"
                    placeholder="Ej: Frente a la Municipalidad"
                    value={puntoEncuentro}
                    onChange={(e) => setPuntoEncuentro(e.target.value)}
                />
            </div>

            <div className="col-md-3">
                <label className="form-label fw-semibold">Responsable</label>
                <input
                    className="form-control"
                    type="text"
                    placeholder="Ej: Pedro Sanchez"
                    value={responsable}
                    onChange={(e) => setResponsable(e.target.value)}
                />
            </div>

            <div className="col-md-3">
                <label className="form-label fw-semibold">Estado</label>
                <select 
                    className="form-select"
                    value={estado}
                    onChange={(e) => setEstado(e.target.value)}
                >
                    <option value="Activa">Activa</option>
                    <option value="Finalizada">Finalizada</option>
                </select>
            </div>
        </div>

        <button
            type="submit"
            className="btn text-white mt-4 px-4"
            style={{ backgroundColor: '#2e7d32' }}
        >
            {idEditar ? "Guardar cambios" : "Agregar ruta"}
        </button>
    </form>
)
}