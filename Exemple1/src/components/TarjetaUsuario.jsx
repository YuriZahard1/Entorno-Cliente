export default function TarjetaUsuario({ nombre, apellido, email, telefono }) {
  return (
    <div className="card shadow-sm">
      <div className="card-header text-center">
        <h5 className="card-title">
          {nombre} {apellido}
        </h5>
      </div>
      <div className="card-body">
        <h6 className="card-subtitle mb-2 text-muted">
          <a href="#" className="card-link">
            <i className="bi bi-envelope"></i>
          </a>
          {email}
        </h6>
        <p className="card-text">
          <a href="#" className="card-link">
            <i className="bi bi-telephone"></i>
          </a>{" "}
          {telefono}
        </p>
        <div className="text-end">
          <button className="btn btn-outline-secondary btn-sm">
            Añadir <i className="bi bi-plus-circle"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
