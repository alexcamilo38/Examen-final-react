import { NavLink, Outlet } from 'react-router-dom';
//importamos las imagen de catalogo
import catalogo from '../../assets/Catalogo.jpg';
//cargamos toda la informacion que le pertenece a SectionCatalogo
function SectionCatalogo() {
  return (
    <section className="seccion">
     {/*importamos la imgagen de los catalogos*/ }
      <img
        src={catalogo}
        alt="Portada del catalogo con bolsas y cajas de compras"
        className="seccion__banner"
      />
      {/*Cargamos las rutas hijas que cargan tanto como fetch y Axios*/}

      <div className="pestanas">
        <NavLink to="/catalogo" end className="pestanas__item">
          Cargados con fetch
        </NavLink>
        <NavLink to="/catalogo/axios" className="pestanas__item">
          Cargados con Axios
        </NavLink>
      </div>

      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCatalogo;
