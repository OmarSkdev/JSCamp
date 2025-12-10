import { Routes, Route } from 'react-router-dom'

import { Header } from "../components/Header"
import { Footer } from "../components/Footer"

import { HomePage } from "../pages/Home"
import { SearchPage } from "../pages/Search"
import { PaginaNoEncontrada } from "../pages/404"

// import { Route } from "../components/Route"
import { useRouter } from "./hooks/useRouter"

import { Contact } from "../pages/Contact"
import { DetallesTrabajo } from '../pages/DetallesTrabajo'

function App() {   
  const { pathActual } = useRouter()


  return (
    <>      
      <Header />
      <Routes>
          <Route path="/" element={<HomePage />} /> 
          <Route path="/search" element={<SearchPage />}/>
          <Route path="*" element={<PaginaNoEncontrada />}/>
          <Route path='/trabajos/:jobId' element={<DetallesTrabajo />}/>
      </Routes>
      
      {/* <Route path="/contact" component={Contact} />         */}
    <Footer/>
    </>
  )
}

export default App
