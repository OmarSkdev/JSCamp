import { Header } from "../components/Header"
import { Footer } from "../components/Footer"

import { HomePage } from "../pages/Home"
import { SearchPage } from "../pages/Search"
import { PaginaNoEncontrada } from "../pages/404"

import { Route } from "../components/Route"
import { useRouter } from "./hooks/useRouter"

import { Contact } from "../pages/Contact"

function App() {   
  const { pathActual } = useRouter()


  return (
    <>      
      <Header />  
      <Route path="/" component={HomePage} /> 
      <Route path="/search" component={SearchPage}/>
      {/* <Route path="/contact" component={Contact} />         */}
    <Footer/>
    </>
  )
}

export default App
