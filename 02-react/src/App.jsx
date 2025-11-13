import { Header } from "../components/Header"
import { Footer } from "../components/Footer"

import { HomePage } from "../pages/Home"
import { SearchPage } from "../pages/Search"
import { PaginaNoEncontrada } from "../pages/404"

function App() {   
  const pathActual = window.location.pathname

  let page = <PaginaNoEncontrada />
  if (pathActual === '/') {
    page = <HomePage />  
  } else if (pathActual === '/search') {
    page = <SearchPage />
  }

  return (
    <>      
      <Header />      
        {page}
    <Footer/>
    </>
  )
}

export default App
