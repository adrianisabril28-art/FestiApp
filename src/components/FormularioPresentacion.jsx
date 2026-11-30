
import { useState } from "react";

function FormularioPresentacion({ artistas, onRegistrar }) {
  const [artistaId, setArtistaId] = useState("");
  const [escenario, setEscenario] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");

  const escenarios = [
    {
      nombre: "Principal",
      icono: "🎤",
      descripcion: "Grandes artistas"
    },
    {
      nombre: "Alternativo",
      icono: "🎸",
      descripcion: "Música en vivo"
    },
    {
      nombre: "Electrónico",
      icono: "🎧",
      descripcion: "DJ y electrónica"
    }
  ];

  const manejarEnvio = (e) => {
    e.preventDefault();

    if (!artistaId || !escenario || !fecha || !hora) {
      alert("Todos los campos son obligatorios");
      return;
    }

    onRegistrar({
      artistaId,
      escenario,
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

      <div className="scenario-options mb-3">
        {escenarios.map((item) => (
          <button
            type="button"
            key={item.nombre}
            className={`scenario-option ${
              escenario === item.nombre ? "selected" : ""
            }`}
            onClick={() => setEscenario(item.nombre)}
          >
            <span className="scenario-icon">{item.icono}</span>
            <strong>{item.nombre}</strong>
            <small>{item.descripcion}</small>
            {escenario === item.nombre && <span>✓ Seleccionado</span>}
          </button>
        ))}
      </div>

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
