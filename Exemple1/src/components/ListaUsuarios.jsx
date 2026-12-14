import TarjetaUsuario from "./TarjetaUsuario";

export default function ListaUsuarios({ usuarios }) {
  return (
    <ul className="list-group">
      {usuarios.map((usuario, index) => (
        <li key={index} className="list-group-item">
          <TarjetaUsuario {...usuario} />
        </li>
      ))}
    </ul>
  );
}
