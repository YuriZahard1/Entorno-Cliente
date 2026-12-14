import "../App.css";

function FichaUsuario({ nombre, apellido, email, telefono }) {
  const hacerClic = () => {
    alert(nombre + " " + apellido + " " + email + " " + telefono);
  };
  return (
    <>
      <div>
        <h1>
          {nombre} - {apellido}
        </h1>
        <p>{email}</p>
        <p>{telefono}</p>
        <button onClick={hacerClic}>Haz Click</button>
      </div>
    </>
  );
}

export default FichaUsuario;
