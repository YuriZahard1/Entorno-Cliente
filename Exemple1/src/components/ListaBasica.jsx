import { useRef, useState } from "react";

export default function ListaBasica() {
  const [texto, setTexto] = useState("");
  const [elementos, setElementos] = useState([]);
  const siguienteId = useRef(0);

  function anyadirElemento(evento) {
    evento.preventDefault();
    const nombre = texto.trim();
    if (!nombre) return;

    const elemento = { id: siguienteId.current, nombre };
    siguienteId.current += 1;
    setElementos((lista) => [...lista, elemento]);
    setTexto("");
  }

  function eliminarElemento(id) {
    setElementos((lista) => lista.filter((elemento) => elemento.id !== id));
  }

  return (
    <section className="border rounded p-3">
      <h2>Ejercicio 3. Lista básica</h2>
      <form onSubmit={anyadirElemento}>
        <label className="form-label" htmlFor="nuevo-elemento">
          Nuevo elemento
        </label>
        <div className="d-flex gap-2">
          <input
            id="nuevo-elemento"
            className="form-control"
            value={texto}
            onChange={(evento) => setTexto(evento.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary">
            Añadir
          </button>
        </div>
      </form>
      <ul className="list-group mt-3">
        {elementos.map((elemento) => (
          <li
            key={elemento.id}
            className="list-group-item d-flex justify-content-between align-items-center gap-2"
          >
            <span className="text-break">{elemento.nombre}</span>
            <button
              type="button"
              className="btn btn-outline-danger"
              onClick={() => eliminarElemento(elemento.id)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
