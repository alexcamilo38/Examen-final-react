//importamos NavLink, Outlet que nos perminen navegar por las rutas hijas
import { NavLink, Outlet } from 'react-router-dom';

import compras from '../assets/compras.jpg';
import { useCarritoStore } from '../store/useCarritoStore.js';

function SectionCompras() {
  const distintos = useCarritoStore((state) => state.productos.length);
 
  return (
    <section className="seccion">
      {/*importamos la imagen de los catalogos*/ }
      <img
        src={compras}
        alt="Portada de compras con un carrito de mercado"
        className="seccion__banner"
      />
     {/*nos permite navegar por las respetivas rutas hijas*/ }
      <div className="pestanas">
        <NavLink to="/compras" end className="pestanas__item">
          Carrito ({distintos})
        </NavLink>
        <NavLink to="/compras/resumen" className="pestanas__item">
          Resumen de compra
        </NavLink>
      </div>

      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCompras;
