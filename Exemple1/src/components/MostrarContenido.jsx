import { useState } from "react";

export default function MostrarContenido() {
  const [visible, setVisible] = useState(false);

  return (
    <section className="border rounded p-3">
      <h2>Ejercicio 2. Mostrar y ocultar texto</h2>
      <button
        type="button"
        className="btn btn-primary"
        aria-expanded={visible}
        onClick={() => setVisible((valor) => !valor)}
      >
        {visible ? "Ocultar contenido" : "Mostrar contenido"}
      </button>
      {visible && (
        <p className="mt-3 mb-0">Este párrafo se muestra al pulsar el botón.</p>
      )}
    </section>
  );
}
