
function Presentaciones({ presentaciones, artistas, onEliminar }) {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>Artista</th>
            <th>Escenario</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {presentaciones.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">
                No hay presentaciones registradas.
              </td>
            </tr>
          ) : (
            presentaciones.map((presentacion) => {
              const artista = artistas.find(
                (a) => String(a.id) === String(presentacion.artistaId)
              );

              return (
                <tr key={presentacion.id}>
                  <td>{artista?.nombre || "Artista no encontrado"}</td>
                  <td>{presentacion.escenario}</td>
                  <td>{presentacion.fecha}</td>
                  <td>{presentacion.hora}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => onEliminar(presentacion.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Presentaciones;
