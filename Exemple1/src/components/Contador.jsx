import { useState } from "react";

export default function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <section className="border rounded p-3">
      <h2>Ejercicio 1. El contador clásico</h2>
      <p className="fs-3" aria-live="polite">
        {contador}
      </p>
      <div className="d-flex flex-wrap gap-2">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setContador((valor) => valor + 1)}
        >
          Incrementar
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setContador((valor) => Math.max(0, valor - 1))}
        >
          Decrementar
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => setContador(0)}
        >
          Resetear
        </button>
      </div>
    </section>
  );
}
