//importamos el useNavigate que me sirve para navegar en diferentes rutas
import { useNavigate } from 'react-router-dom';

function NoEncontrado() {
  const navigate = useNavigate();

  return (
    <div className="estado estado--vacio">
      <h2>404 · Página no encontrada</h2>
     {/*me sirve para devolverme al anterior vista que estaba*/}
      <button type="button" className="btn btn--secundario" onClick={() => navigate(-1)}>
        ← Volver
      </button>
    </div>
  );
}

export default NoEncontrado;
