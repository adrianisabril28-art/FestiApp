
import { useState } from "react";

function FormularioArtista({ onRegistrar }) {
  const [nombre, setNombre] = useState("");
  const [genero, setGenero] = useState("");
  const [pais, setPais] = useState("");

  const manejarEnvio = (e) => {
    e.preventDefault();

    if (!nombre.trim() || !genero.trim() || !pais.trim()) {
      alert("Todos los campos son obligatorios");
      return;
    }

    onRegistrar({
      nombre: nombre.trim(),
      genero: genero.trim(),
      pais: pais.trim()
    });

    setNombre("");
    setGenero("");
    setPais("");
  };

  return (
    <form onSubmit={manejarEnvio} className="card card-body shadow-sm mb-4">
      <h5 className="mb-3">Registrar nuevo artista</h5>

      <div className="mb-3">
        <label className="form-label">Nombre del artista</label>
        <input
          className="form-control"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Ej. Shakira"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Género musical</label>
        <input
          className="form-control"
          value={genero}
          onChange={(e) => setGenero(e.target.value)}
          placeholder="Ej. Pop"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">País</label>
        <input
          className="form-control"
          value={pais}
          onChange={(e) => setPais(e.target.value)}
          placeholder="Ej. Colombia"
        />
      </div>

      <button className="btn btn-primary" type="submit">
        Registrar artista
      </button>
    </form>
  );
}

export default FormularioArtista;
