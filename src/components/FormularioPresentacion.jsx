
import { useState } from "react";

function FormularioPresentacion({ artistas, onRegistrar }) {
  const [artistaId, setArtistaId] = useState("");
  const [escenario, setEscenario] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");

  const manejarEnvio = (e) => {
    e.preventDefault();

    if (!artistaId || !escenario.trim() || !fecha || !hora) {
      alert("Todos los campos son obligatorios");
      return;
    }

    onRegistrar({
      artistaId,
      escenario: escenario.trim(),
      fecha,
      hora
    });

    setArtistaId("");
    setEscenario("");
    setFecha("");
    setHora("");
  };

  return (
    <form
      className="card card-body shadow-sm mb-4"
      onSubmit={manejarEnvio}
    >
      <h5 className="mb-3">Registrar presentación</h5>

      <label className="form-label">Artista</label>
      <select
        className="form-select mb-3"
        value={artistaId}
        onChange={(e) => setArtistaId(e.target.value)}
      >
        <option value="">Selecciona un artista</option>
        {artistas.map((artista) => (
          <option key={artista.id} value={artista.id}>
            {artista.nombre}
          </option>
        ))}
      </select>

      <label className="form-label">Escenario</label>
      <input
        className="form-control mb-3"
        value={escenario}
        onChange={(e) => setEscenario(e.target.value)}
        placeholder="Ej. Escenario principal"
      />

      <label className="form-label">Fecha</label>
      <input
        type="date"
        className="form-control mb-3"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
      />

      <label className="form-label">Hora</label>
      <input
        type="time"
        className="form-control mb-3"
        value={hora}
        onChange={(e) => setHora(e.target.value)}
      />

      <button className="btn btn-primary" type="submit">
        Registrar presentación
      </button>
    </form>
  );
}

export default FormularioPresentacion;
