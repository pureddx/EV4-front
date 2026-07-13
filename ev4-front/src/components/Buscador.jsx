export const Buscador = ({busqueda, setBusqueda, setPaginaActual}) => {
    return (
        <div className="mb-3">
            <input 
                type="text" 
                className="form-control"
                placeholder="Buscar por nombre o tipo de movilidad:"
                value={busqueda}
                onChange={(e) => {
                    setBusqueda(e.target.value);
                    setPaginaActual(1);
                }}
            />
        </div>
    )
}