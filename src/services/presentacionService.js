
const API_URL = "http://localhost:3001/presentaciones";

// Obtener presentaciones
export const obtenerPresentaciones = async () => {
  try {
    const respuesta = await fetch(API_URL);

    if (!respuesta.ok) {
      throw new Error("Error al consultar presentaciones");
    }

    return await respuesta.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
};

// Registrar presentación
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
      throw new Error("Error al registrar presentación");
    }

    return await respuesta.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
};

// Eliminar presentación
export const eliminarPresentacion = async (id) => {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!respuesta.ok) {
      throw new Error("Error al eliminar presentación");
    }

    return true;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
