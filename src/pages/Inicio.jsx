//useNavigate que sirve para navegar por diferente rutas
import { useNavigate } from 'react-router-dom';
//importamos lo que son las imagenes tanto para catalogo como para compra
import Catalogotienda from '../assets/Catalogo.jpg';
import Comprastienda from '../assets/compras.jpg';

function Inicio() {
  const navigate = useNavigate();

  return (
    <div className="inicio">
        {/*Cargamosla informacion  de nuestar tienda*/}
      <h2 className="inicio__titulo">Bienvenido a la Tienda FRUTIVALLE</h2>
      <p className="inicio__texto">
        Explora productos reales traídos desde APIs libres, agrégalos a tu
        carrito y revisa el resumen de tu compra.
      </p>

      <div className="inicio__tarjetas">
        {/*targeta que le pertenece catalogos*/}

        <article className="tarjeta-inicio">
          <img src={Catalogotienda} alt="Vista previa del catalogo" />
          <h3>Catálogo</h3>
          <p>Productos.</p>
          <button
            type="button"
            className="btn btn--primario"
            onClick={() => navigate('/catalogo')}
          >
            Ver catalogo de nuestra tienda
          </button>
        </article>

        {/*targeta que le pertenece a Mis compras*/}
        <article className="tarjeta-inicio">
          <img src={Comprastienda} alt="Vista previa del carrito" />
          <h3>Mis compras</h3>
          <p>Carrito agregar, sumar, restar y eliminar.</p>
          <button
            type="button"
            className="btn btn--secundario"
            onClick={() => navigate('/compras')}
          >
            Ir al carrito de nuestra tienda
          </button>
        </article>
      </div>
    </div>
  );
}

export default Inicio;
