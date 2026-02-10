import { lazy, Suspense } from 'react'

import { Routes, Route } from 'react-router-dom'

import { Header } from "../components/Header"
import { Footer } from "../components/Footer"
import { ProtectedRouter } from '../components/ProtectedRoutes.jsx'


const HomePage = lazy(() => import('../pages/Home.jsx'))
const SearchPage = lazy(() => import('../pages/Search.jsx'))
const PaginaNoEncontrada = lazy(() => import('../pages/404.jsx'))
const DetallesTrabajo = lazy(() => import('../pages/DetallesTrabajo.jsx'))
const PerfilPage = lazy(() => import('../pages/PerfilPage.jsx'))

const Login = lazy(() => import('../pages/Login.jsx'))
const Register = lazy(() => import('../pages/Register.jsx'))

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
            <Route path='/login' element={< Login />} />
            <Route path='/perfil' element={
              <ProtectedRouter redirectTo="/login">
                  <PerfilPage />
              </ProtectedRouter>
            }
            />
            <Route path='/register' element={<Register />} />
          </Routes>
      </Suspense>
    
      
      {/* <Route path="/contact" component={Contact} />         */}
    <Footer/>
    </>
  )
}

export default App
