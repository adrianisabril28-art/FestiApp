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

  // CARGAR DATOS
  const cargarDatos = async () => {
    try {
      setCargando(true);
      setError("");

      const [datosArtistas, datosPresentaciones] = await Promise.all([
        obtenerArtistas(),
        obtenerPresentaciones()
      ]);

      if (
        !Array.isArray(datosArtistas) ||
        !Array.isArray(datosPresentaciones)
      ) {
        throw new Error("La API no devolvió listas válidas.");
      }

      setArtistas(datosArtistas);
      setPresentaciones(datosPresentaciones);

    } catch (error) {
      console.error("Error al cargar datos:", error);
      setError(
        "No se pudieron cargar los datos. Revisa JSON Server."
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  // REGISTRAR ARTISTA
  const agregarArtista = async (artista) => {
    try {
      setError("");
      setMensaje("");

      const nuevoArtista = await registrarArtista(artista);

      setArtistas((anteriores) => [
        ...anteriores,
        nuevoArtista
      ]);

      setMensaje("¡Artista registrado correctamente!");

    } catch (error) {
      console.error(error);
      setError("No se pudo registrar el artista.");
    }
  };

  // REGISTRAR PRESENTACIÓN
  const agregarPresentacion = async (presentacion) => {
    try {
      setError("");
      setMensaje("");

      const nuevaPresentacion =
        await registrarPresentacion(presentacion);

      setPresentaciones((anteriores) => [
        ...anteriores,
        nuevaPresentacion
      ]);

      setMensaje("¡Presentación registrada correctamente!");

    } catch (error) {
      console.error(error);
      setError("No se pudo registrar la presentación.");
    }
  };

  // ELIMINAR PRESENTACIÓN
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
          (presentacion) =>
            String(presentacion.id) !== String(id)
        )
      );

      setMensaje("Presentación eliminada correctamente.");

    } catch (error) {
      console.error(error);
      setError("No se pudo eliminar la presentación.");
    }
  };

  return (
    <main className="dashboard">

      {/* BARRA LATERAL */}
      <aside className="sidebar">

        <div className="sidebar-logo">
          <div className="logo-icon">♫</div>

          <div>
            <h2>Festi<span>App</span></h2>
            <small>FESTIVAL 2026</small>
          </div>
        </div>

        <div className="sidebar-menu">

          <span className="menu-label">MENÚ PRINCIPAL</span>

          <a href="#inicio" className="menu-item active">
            <span>⌂</span>
            Inicio
          </a>

          <a href="#artistas" className="menu-item">
            <span>♫</span>
            Artistas
          </a>

          <a href="#presentaciones" className="menu-item">
            <span>▤</span>
            Presentaciones
          </a>

          <span className="menu-label menu-label-second">
            INFORMACIÓN
          </span>

          <a href="#acerca" className="menu-item">
            <span>ⓘ</span>
            Acerca de
          </a>

        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-music-icon">🎵</div>

          <h3>La música nos une</h3>

          <p>
            Vive la experiencia de nuestro festival.
          </p>

          <span>FestiApp © 2026</span>
        </div>

      </aside>

      {/* ÁREA PRINCIPAL */}
      <div className="dashboard-main">

        {/* BARRA SUPERIOR */}
        <header className="topbar" id="inicio">

          <div>
            <span className="topbar-subtitle">
              PANEL DE ADMINISTRACIÓN
            </span>

            <h2>¡Bienvenido a FestiApp!</h2>
          </div>

          <div className="topbar-right">
            <span className="status-indicator"></span>
            <span>Festival activo</span>
            <div className="admin-avatar">♫</div>
          </div>

        </header>

        {/* CONTENIDO */}
        <div className="dashboard-content">

          {/* BANNER PRINCIPAL */}
          <section className="hero-banner">
<img
  src="/image/festival.jpg.jpeg"
  alt="Escenario del festival"
  className="festival-image"
/>
            <div className="hero-information">

              <span className="hero-tag">
                ✦ EXPERIENCIA MUSICAL 2026
              </span>

              <h1>
                La música nos une.
                <br />
                <span>El festival nos conecta.</span>
              </h1>

              <p>
                Administra los artistas, organiza los escenarios
                y disfruta de cada presentación.
              </p>

              <a href="#artistas" className="hero-button">
                Explorar artistas <span>→</span>
              </a>

            </div>

            <div className="hero-decoration">
              <div className="music-circle">
                <span>♫</span>
              </div>

              <div className="music-note note-one">♪</div>
              <div className="music-note note-two">♫</div>
              <div className="music-note note-three">♬</div>
            </div>

            <div className="hero-bottom-text">
              FESTIVAL DE MÚSICA · EDICIÓN 2026
            </div>

          </section>

          {/* MENSAJES */}
          {mensaje && (
            <div className="dashboard-alert success-alert">
              <span>✓</span>
              {mensaje}
              <button onClick={() => setMensaje("")}>×</button>
            </div>
          )}

          {error && (
            <div className="dashboard-alert error-alert">
              <span>!</span>
              {error}
              <button onClick={() => setError("")}>×</button>
            </div>
          )}

          {/* ESTADÍSTICAS */}
          <section className="stats-section">

            <div className="stats-heading">
              <div>
                <span className="section-eyebrow">RESUMEN GENERAL</span>
                <h2>Tu festival en cifras</h2>
              </div>

              <span className="stats-period">TEMPORADA 2026</span>
            </div>

            <div className="stats-grid">

              <div className="stat-card stat-purple">
                <div className="stat-icon">♫</div>

                <div className="stat-info">
                  <span>TOTAL DE ARTISTAS</span>
                  <strong>{artistas.length}</strong>
                  <small>Artistas registrados</small>
                </div>

                <div className="stat-decoration">♫</div>
              </div>

              <div className="stat-card stat-pink">
                <div className="stat-icon">▤</div>

                <div className="stat-info">
                  <span>PRESENTACIONES</span>
                  <strong>{presentaciones.length}</strong>
                  <small>Eventos programados</small>
                </div>

                <div className="stat-decoration">♪</div>
              </div>

              <div className="stat-card stat-blue">
                <div className="stat-icon">◈</div>

                <div className="stat-info">
                  <span>ESCENARIOS</span>
                  <strong>
                    {new Set(
                      presentaciones.map((p) => p.escenario)
                    ).size}
                  </strong>
                  <small>Espacios utilizados</small>
                </div>

                <div className="stat-decoration">✦</div>
              </div>

            </div>

          </section>

          {/* CARGANDO */}
          {cargando ? (

            <div className="dashboard-loading">
              <div className="spinner-border"></div>
              <p>Cargando información del festival...</p>
            </div>

          ) : (

            <>

              {/* ARTISTAS */}
              <section
                className="dashboard-section"
                id="artistas"
              >

                <div className="section-title-row">

                  <div>
                    <span className="section-eyebrow">
                      01 / TALENTO MUSICAL
                    </span>

                    <h2>Gestión de artistas</h2>

                    <p>
                      Descubre y administra a los protagonistas
                      de nuestro festival.
                    </p>
                  </div>

                  <div className="section-counter">
                    {artistas.length} artistas
                  </div>

                </div>

                <div className="dashboard-panel">

                  <div className="panel-heading">
                    <div>
                      <span className="panel-icon">＋</span>
                      <h3>Registrar nuevo artista</h3>
                    </div>
                  </div>

                  <FormularioArtista
                    onRegistrar={agregarArtista}
                  />

                </div>

                <div className="artists-heading">
                  <h3>Artistas registrados</h3>
                  <span>✦ Talento del festival</span>
                </div>

                <div className="artists-container">
                  <Artistas artistas={artistas} />
                </div>

              </section>

              {/* PRESENTACIONES */}
              <section
                className="dashboard-section presentations-section"
                id="presentaciones"
              >

                <div className="section-title-row">

                  <div>
                    <span className="section-eyebrow">
                      02 / ESCENARIOS
                    </span>

                    <h2>Presentaciones</h2>

                    <p>
                      Organiza las fechas, horarios y escenarios
                      de cada espectáculo.
                    </p>
                  </div>

                  <div className="section-counter">
                    {presentaciones.length} eventos
                  </div>

                </div>

                <div className="dashboard-panel">

                  <div className="panel-heading">
                    <div>
                      <span className="panel-icon">＋</span>
                      <h3>Programar presentación</h3>
                    </div>
                  </div>

                  <FormularioPresentacion
                    artistas={artistas}
                    onRegistrar={agregarPresentacion}
                  />

                </div>

                <div className="artists-heading">
                  <h3>Programación del festival</h3>
                  <span>✦ Agenda musical</span>
                </div>

                <div className="presentations-container">
                  <Presentaciones
                    presentaciones={presentaciones}
                    artistas={artistas}
                    onEliminar={borrarPresentacion}
                  />
                </div>

              </section>

            </>

          )}

          {/* ACERCA DE */}
          <footer className="dashboard-footer" id="acerca">

            <div className="footer-logo">
              ♫ <span>FestiApp</span>
            </div>

            <p>
              La música crea momentos inolvidables.
            </p>

            <small>
              Proyecto académico de gestión de festivales musicales · 2026
            </small>

          </footer>

        </div>

      </div>

    </main>
  );
}

export default App;