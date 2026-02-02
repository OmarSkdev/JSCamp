import { lazy, Suspense } from 'react'

import { Routes, Route } from 'react-router-dom'

import { Header } from "../components/Header"
import { Footer } from "../components/Footer"

const HomePage = lazy(() => import('../pages/Home.jsx'))
const SearchPage = lazy(() => import('../pages/Search.jsx'))
const PaginaNoEncontrada = lazy(() => import('../pages/404.jsx'))
const DetallesTrabajo = lazy(() => import('../pages/DetallesTrabajo.jsx'))

function App() {  
  
  return (
    <>      
      <Header  />
      <Suspense>
          <Routes>
            <Route path="/" element={<HomePage />} /> 
            <Route path="/search" element={<SearchPage />}/>
            <Route path="*" element={<PaginaNoEncontrada />}/>
            <Route path="/trabajos/:jobId" element={<DetallesTrabajo />}/>
          </Routes>
      </Suspense>
    
      
      {/* <Route path="/contact" component={Contact} />         */}
    <Footer/>
    </>
  )
}

export default App
