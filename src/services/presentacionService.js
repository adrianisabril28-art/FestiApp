
const API_URL = "http://localhost:3001/presentaciones";

// Consultar todas las presentaciones
export const obtenerPresentaciones = async () => {
  try {
    const respuesta = await fetch(API_URL);

    if (!respuesta.ok) {
      throw new Error("Error al consultar las presentaciones");
    }

    return await respuesta.json();
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
};

// Registrar una presentación
export const registrarPresentacion = async (presentacion) => {
  try {
    const respuesta = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(presentacion)
    });

    if (!respuesta.ok) {
      throw new Error("No se pudo registrar la presentación");
    }

    return await respuesta.json();
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
};

// Eliminar una presentación
export const eliminarPresentacion = async (id) => {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!respuesta.ok) {
      throw new Error("No se pudo eliminar la presentación");
    }

    return true;
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
};
