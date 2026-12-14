import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap";

import ListaUsuarios from "./components/ListaUsuarios";
import Contador from "./components/Contador";
import MostrarContenido from "./components/MostrarContenido";
import ListaBasica from "./components/ListaBasica";

function App() {
  const usuarios = [
    {
      nombre: "María",
      apellido: "López",
      email: "invalid@email.moc",
      telefono: "123456789",
    },
    {
      nombre: "Juan",
      apellido: "Pérez",
      email: "invalid@email.moc",
      telefono: "987654321",
    },
    {
      nombre: "Pedro",
      apellido: "Martín",
      email: "invalid@email.moc",
      telefono: "123123123",
    },
  ];

  return (
    <>
      <h1 className="text-center mt-5">Lista de usuarios</h1>
      <div className="container mt-5 d-flex flex-wrap justify-content-center gap-3">
        <ListaUsuarios usuarios={usuarios} />
      </div>
      <div className="container my-5 d-grid gap-4">
        <Contador />
        <MostrarContenido />
        <ListaBasica />
      </div>
    </>
  );
}

export default App;
