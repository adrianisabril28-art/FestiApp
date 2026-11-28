
function Artistas({ artistas }) {
  return (
    <div className="row g-3">
      {artistas.length === 0 ? (
        <p className="text-muted">No hay artistas registrados.</p>
      ) : (
        artistas.map((artista) => (
          <div className="col-md-4" key={artista.id}>
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold">
                  {artista.nombre}
                </h5>
                <p className="mb-1">
                  <strong>Género:</strong> {artista.genero}
                </p>
                <p className="mb-0">
                  <strong>País:</strong> {artista.pais}
                </p>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Artistas;
