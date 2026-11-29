
import { useEffect, useState } from "react";

import {
  obtenerArtistas,
  registrarArtista
} from "./services/artistaService";

import {
  obtenerPresentaciones,
  registrarPresentacion,
  eliminarPresentacion
} from "./services/presentacionService";

import Artistas from "./components/Artistas";
import FormularioArtista from "./components/FormularioArtista";
import Presentaciones from "./components/Presentaciones";
import FormularioPresentacion from "./components/FormularioPresentacion";

import "./App.css";

function App() {
  const [artistas, setArtistas] = useState([]);
  const [presentaciones, setPresentaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const cargarDatos = async () => {
    try {
      setCargando(true);
      setError("");

      const [datosArtistas, datosPresentaciones] = await Promise.all([
        obtenerArtistas(),
        obtenerPresentaciones()
      ]);

      setArtistas(datosArtistas);
      setPresentaciones(datosPresentaciones);
    } catch {
      setError("No se pudieron cargar los datos. Comprueba la conexión.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const agregarArtista = async (artista) => {
    try {
      setError("");
      setMensaje("");

      const nuevoArtista = await registrarArtista(artista);
      setArtistas((anteriores) => [...anteriores, nuevoArtista]);
      setMensaje("¡Artista registrado correctamente!");
    } catch {
      setError("No se pudo registrar el artista.");
    }
  };

  const agregarPresentacion = async (presentacion) => {
    try {
      setError("");
      setMensaje("");

      const nuevaPresentacion = await registrarPresentacion(presentacion);

      setPresentaciones((anteriores) => [
        ...anteriores,
        nuevaPresentacion
      ]);

      setMensaje("¡Presentación registrada correctamente!");
    } catch {
      setError("No se pudo registrar la presentación.");
    }
  };

  const borrarPresentacion = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar esta presentación?"
    );

    if (!confirmar) return;

    try {
      setError("");
      setMensaje("");

      await eliminarPresentacion(id);

      setPresentaciones((anteriores) =>
        anteriores.filter(
          (presentacion) => String(presentacion.id) !== String(id)
        )
      );

      setMensaje("Presentación eliminada correctamente.");
    } catch {
      setError("No se pudo eliminar la presentación.");
    }
  };

  return (
    <main className="festival-app">
      <header className="festival-header">
        <div className="header-content">
          <span className="festival-tag">★ EL FESTIVAL DE LA MÚSICA ★</span>

          <h1>Festi<span>App</span></h1>

          <p>La música nos une. Vive cada presentación.</p>

          <div className="header-stats">
            <div>
              <strong>{artistas.length}</strong>
              <span>Artistas</span>
            </div>

            <div>
              <strong>{presentaciones.length}</strong>
              <span>Presentaciones</span>
            </div>
          </div>
        </div>
      </header>

      <div className="festival-content">
        {mensaje && (
          <div className="alert alert-success">{mensaje}</div>
        )}

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {cargando ? (
          <div className="loading-message">
            <div className="spinner-border text-light" />
            <p>Cargando el festival...</p>
          </div>
        ) : (
          <>
            <section className="festival-section">
              <div className="section-heading">
                <span>01 / TALENTO</span>
                <h2>Gestión de artistas</h2>
                <p>Conoce y administra a los protagonistas del festival.</p>
              </div>

              <FormularioArtista onRegistrar={agregarArtista} />

              <h3 className="subheading">Artistas registrados</h3>

              <Artistas artistas={artistas} />
            </section>

            <div className="section-divider" />

            <section className="festival-section">
              <div className="section-heading">
                <span>02 / ESCENARIOS</span>
                <h2>Presentaciones</h2>
                <p>Organiza las fechas y horarios de cada espectáculo.</p>
              </div>

              <FormularioPresentacion
                artistas={artistas}
                onRegistrar={agregarPresentacion}
              />

              <h3 className="subheading">Programación del festival</h3>

              <Presentaciones
                presentaciones={presentaciones}
                artistas={artistas}
                onEliminar={borrarPresentacion}
              />
            </section>
          </>
        )}

        <footer className="festival-footer">
          <h3>FestiApp 🎵</h3>
          <p>La música crea momentos inolvidables.</p>
          <small>Proyecto académico de gestión de festivales musicales.</small>
        </footer>
      </div>
    </main>
  );
}

export default App;
