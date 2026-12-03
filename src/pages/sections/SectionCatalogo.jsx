import { NavLink, Outlet } from 'react-router-dom';

import catalogo from '../../assets/Catalogo.jpg';

function SectionCatalogo() {
  return (
    <section className="seccion">
     
      <img
        src={catalogo}
        alt="Portada del catálogo con bolsas y cajas de compras"
        className="seccion__banner"
      />

      <div className="pestanas">
        <NavLink to="/catalogo" end className="pestanas__item">
          Cargados con fetch
        </NavLink>
      </div>

     
      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCatalogo;
