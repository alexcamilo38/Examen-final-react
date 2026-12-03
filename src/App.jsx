import { Routes,Route } from "react-router-dom"
import Layout from "./layouts/Layout"
import Inicio from "./pages/Inicio"
import SectionCatalogo from "./pages/sections/SectionCatalogo"

function App  () {
  return (
     <Routes>
    
      <Route path="/" element={<Layout />}>
       
        <Route index element={<Inicio />} />

        <Route path="catalogo" element={<SectionCatalogo />}>
          
        </Route>

      </Route>
    </Routes>
  )
}

export default App
