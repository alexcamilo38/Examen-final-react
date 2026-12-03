import { Routes,Route } from "react-router-dom"
import Layout from "./layouts/Layout"
import Inicio from "./pages/Inicio"

function App  () {
  return (
     <Routes>
    
      <Route path="/" element={<Layout />}>
       
        <Route index element={<Inicio />} />

      </Route>
    </Routes>
  )
}

export default App
