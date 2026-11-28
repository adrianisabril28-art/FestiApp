
const API_URL = "http://localhost:3001/artistas";

// Consultar todos los artistas
export const obtenerArtistas = async () => {
  try {
    const respuesta = await fetch(API_URL);

    if (!respuesta.ok) {
      throw new Error("Error al consultar los artistas");
    }

    return await respuesta.json();
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
};

// Registrar un artista
export const registrarArtista = async (artista) => {
  try {
    const respuesta = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(artista)
    });

    if (!respuesta.ok) {
      throw new Error("No se pudo registrar el artista");
    }

    return await respuesta.json();
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
};
