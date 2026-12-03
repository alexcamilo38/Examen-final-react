import { Routes,Route } from "react-router-dom"
import Layout from "./layouts/Layout"
import Inicio from "./pages/Inicio"
import SectionCatalogo from "./sections/SectionCatalogo"
import ProductosFetch from "./pages/ProductosFetch"
import ProductosAxios from "./pages/ProductosAxios"
import SectionCompras from "./sections/SectionCompras"
import Carrito from "./pages/Carrito"
import Resumen from "./pages/Resumen"
import NoEncontrado from "./pages/NoEncontrado"

function App  () {
  return (
     <Routes>
    
     
      <Route path="/" element={<Layout />}>
       
        <Route index element={<Inicio />} />

        
        <Route path="catalogo" element={<SectionCatalogo />}>
          <Route index element={<ProductosFetch />} />
          <Route path="axios" element={<ProductosAxios />} />
        </Route>

        
        <Route path="compras" element={<SectionCompras />}>
          <Route index element={<Carrito />} />
          <Route path="resumen" element={<Resumen />} />
        </Route>

       
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}

export default App
