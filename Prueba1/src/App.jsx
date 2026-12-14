import "./App.css";
import FichaUsuario from "./components/FichaUsuarios";

function App() {
  const usuarios = [
    {
      nombre: "Maria",
      apellido: "Gonzalez",
      email: "maria@email.com",
      telefono: "123456789",
    },
    {
      nombre: "Mario",
      apellido: "Saez",
      email: "Mario@email.com",
      telefono: "987654321",
    },
    {
      nombre: "Martina",
      apellido: "Gimenez",
      email: "martina@email.com",
      telefono: "987612345",
    },
  ];

  return (
    <>
      {usuarios.map((usuario) => (
        <FichaUsuario
          key={usuario.email}
          nombre={usuario.nombre}
          apellido={usuario.apellido}
          email={usuario.email}
          telefono={usuario.telefono}
        />
      ))}
    </>
  );
}

export default App;
