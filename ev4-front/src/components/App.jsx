import { useState, useEffect } from 'react';
import { RutaCard } from './RutaCard.jsx';
import { Buscador } from './Buscador.jsx';
import { Formulario } from './Formulario.jsx';


export const App = () => {
    
    const [rutas, setRutas] = useState(() => {
        const rutasAlmacenadas = JSON.parse(localStorage.getItem("rutas"));
        return rutasAlmacenadas || [];
    });
    const [idEditar, setIdEditar] = useState(null);
    const [busqueda, setBusqueda] = useState("");
    const [paginaActual, setPaginaActual] = useState(1);
    const RUTAS_POR_PAGINA = 5;

    const [nombre, setNombre] = useState("");
    const [tipoMovilidad, setTipoMovilidad] = useState("Bicicleta");
    const [distancia, setDistancia] = useState("");
    const [puntoEncuentro, setPuntoEncuentro] = useState("");
    const [responsable, setResponsable] = useState("");
    const [estado, setEstado] = useState("Activa");

    useEffect(() => {
        localStorage.setItem("rutas", JSON.stringify(rutas));
    }, [rutas]);


    const agregarRuta = (e) => {
        e.preventDefault();

        /* Valuidacion: todos los campos son obligatorios */
        if (!nombre || !tipoMovilidad || !distancia || !puntoEncuentro || !responsable || !estado){
            alert("Todos los campos son obligatorios");
            return;
        }

        /* Validacion: distancia mayor que 0 */
        if (Number(distancia) <= 0) {
            alert("La distancia debe ser mayor que 0");
            return;
        }

        /* Validacion: nombre no repetido */
        let nombreRepetido = false;
        for (let i = 0; i < rutas.length; i++) {
            if (rutas[i].nombre.toLowerCase() === nombre.toLowerCase() && rutas[i].id !== idEditar) {
                nombreRepetido = true;
                break;
            }
        }

        if (nombreRepetido) {
            alert("Ya existe una ruta con ese nombre");
            return;
        }

        /* Validacion: responsable con al menos 3 caracteres */
        if (responsable.trim().length < 3) {
            alert("El responsable debe tener al menos 3 caracteres");
            return;
        }

        if (idEditar) {
            /* Actualizar rutas */
            const actualizarRutas = rutas.map((ruta) =>
                ruta.id === idEditar
                    ? { ...ruta, nombre, tipoMovilidad, distancia: Number(distancia), puntoEncuentro, responsable, estado }
                    : ruta
            );
            setRutas(actualizarRutas);
            setIdEditar(null);
        } else {
            /* Agregar nueva ruta */
            const nuevaRuta = {
                id: Date.now(),
                nombre,
                tipoMovilidad,
                distancia: Number(distancia),
                puntoEncuentro,
                responsable,
                estado
            };
            setRutas((prevRutas) => [...prevRutas, nuevaRuta]);
        }

        setNombre("");
        setTipoMovilidad("Bicicleta");
        setDistancia("");
        setPuntoEncuentro("");
        setResponsable("");
        setEstado("Activa");
    }

    const editarRuta = (ruta) => {
        setNombre(ruta.nombre);
        setTipoMovilidad(ruta.tipoMovilidad);
        setDistancia(ruta.distancia);
        setPuntoEncuentro(ruta.puntoEncuentro);
        setResponsable(ruta.responsable);
        setEstado(ruta.estado);
        setIdEditar(ruta.id);
    }

    const eliminarRuta = (id) => {
        const quitarRuta = rutas.filter((ruta) => ruta.id !== id);
        setRutas(quitarRuta);
    }

    /* Filtrar rutas segun la busqueda */
    const rutasFiltradas = [];
    for (let i = 0; i < rutas.length; i++) {
        const coincideNombre = rutas[i].nombre.toLowerCase().includes(busqueda.toLowerCase());
        const coincideTipo = rutas[i].tipoMovilidad.toLowerCase().includes(busqueda.toLowerCase());
        if (coincideNombre || coincideTipo) {
            rutasFiltradas.push(rutas[i]);
        }
    }

    const inicio = (paginaActual - 1) * RUTAS_POR_PAGINA;
    const rutasPagina = [];
    for (let i = inicio; i < inicio + RUTAS_POR_PAGINA && i < rutasFiltradas.length; i++){
        rutasPagina.push(rutasFiltradas[i]);        
    }
    
    const totalPaginas = Math.ceil(rutasFiltradas.length / RUTAS_POR_PAGINA);


    return (
        <div className="container my-5">
            
            <div className="mb-3">
                <h1 className="fw-bold" style={{color: '#1b5e20'}}>EcoMove</h1>
                <p className="text-muted">Registro de ruta de movilidad sustentable</p>

            </div>

            <div className="card shadow-sm mb-4 border-0">
                <div className="card-body p-4">
                    <h5 className="card-title mb-3">
                        {idEditar ? "Editar ruta" : "Registrar nueva ruta"}
                    </h5>
                    <Formulario 
                        nombre={nombre} setNombre={setNombre}
                        tipoMovilidad={tipoMovilidad} setTipoMovilidad={setTipoMovilidad}
                        distancia={distancia} setDistancia={setDistancia}
                        puntoEncuentro={puntoEncuentro} setPuntoEncuentro={setPuntoEncuentro}
                        responsable={responsable} setResponsable={setResponsable}
                        estado={estado} setEstado={setEstado}
                        idEditar={idEditar}
                        onSubmit={agregarRuta}
                    />
                </div>
            </div>


            <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                    <h5 className="card-title mb-3">Rutas registradas</h5>
                    <Buscador busqueda={busqueda} setBusqueda={setBusqueda} setPaginaActual={setPaginaActual} />

                    <p className="text-muted small mb-3">
                        {rutasFiltradas.length} {rutasFiltradas.length === 1 ? "ruta encontrada" : "rutas encontradas"}
                    </p>

                    {rutasPagina.length === 0 && (
                        <p className="text-center text-muted py-4">No hay rutas para mostrar.</p>
                    )}

                    <div className="table-responsive">
                        <table className="table align-middle">
                            <thead>
                                <tr className="text-muted small">
                                    <th>Nombre</th>
                                    <th>Tipo</th>
                                    <th>Distancia</th>
                                    <th>Punto de encuentro</th>
                                    <th>Responsable</th>
                                    <th>Estado</th>
                                    <th className="text-end">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rutasPagina.map((ruta) => (
                                    <RutaCard 
                                        key={ruta.id}
                                        ruta={ruta}
                                        onEditar={editarRuta}
                                        onEliminar={eliminarRuta}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {totalPaginas > 1 && (
                        <div className="d-flex justify-content-center gap-2 mt-3">
                            <button
                                className="btn btn-outline-secondary"
                                disabled={paginaActual === 1}
                                onClick={() => setPaginaActual(paginaActual - 1)}
                            >
                                Anterior
                            </button>
                            <span className="align-self-center">Pagina {paginaActual} de {totalPaginas || 1}</span>
                            <button
                                className="btn btn-outline-secondary"
                                disabled={paginaActual === totalPaginas || totalPaginas === 0}
                                onClick={() => setPaginaActual(paginaActual + 1)}
                            >   
                                Siguiente
                            </button>
                         </div>
                    )}
                </div>
            </div>
        </div>
    )
}