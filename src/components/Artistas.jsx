
function Artistas({ artistas }) {
  const colores = [
    "artist-purple",
    "artist-pink",
    "artist-blue",
    "artist-orange"
  ];

  const obtenerImagen = (nombre) => {
    const nombreArtista = nombre.toLowerCase();

    if (nombreArtista.includes("daddy yankee")) {
      return "/image/daddy-yankee.jpg.jpg";
    }

    if (nombreArtista.includes("shakira")) {
      return "/image/shakira.jpg.jpg";
    }

    if (nombreArtista.includes("camilo")) {
      return "/image/camilo.jpg.jpg";
    }

    if (nombreArtista.includes("romeo santos")) {
      return "/image/romeo-santos.jpg.jpeg";
    }

    return null;
  };

  return (
    <div className="row g-4">
      {artistas.length === 0 ? (
        <div className="col-12">
          <div className="empty-artists">
            <span>🎤</span>
            <p>No hay artistas registrados todavía.</p>
          </div>
        </div>
      ) : (
        artistas.map((artista, index) => (
          <div className="col-md-6 col-lg-3" key={artista.id}>
            <div className={`artist-card ${colores[index % colores.length]}`}>
              <div className="artist-number">
                ARTISTA {String(index + 1).padStart(2, "0")}
              </div>

              <div className="artist-icon">
                {obtenerImagen(artista.nombre) ? (
                  <img
                    src={obtenerImagen(artista.nombre)}
                    alt={artista.nombre}
                    className="artist-image"
                  />
                ) : (
                  <span>🎤</span>
                )}
              </div>

              <div className="artist-info">
                <h4>{artista.nombre}</h4>

                <span className="artist-genre">
                  {artista.genero}
                </span>

                <p>
                  <span>🌎</span> {artista.pais}
                </p>
              </div>

              <div className="artist-decoration">♪</div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Artistas;
