
import { Fragment, useState } from "react"
import { Paginacion } from "../components/Paginacion"
import { JobListings } from "../components/JobListings"
import jobsData from "./data.json"
import { SearchFormSection } from "../components/SearchFormSection"

const RESULTADOS_POR_PAG = 4

function Header() {
  return (
    <header>
        <h1>
            <svg fill="none" stroke="currentColor" strokeLinecap="round" 
                strokeLinejoin="round" strokeWidth="2"
                viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
            Dev Jobs
        </h1>        
    </header>
  )
}



function Footer() {
  return(
    <footer>
        <small>&copy; 2025 DevJobs. Todos los derechos reservados.</small>
    </footer>
  )
}

/* function JobListings() {
  return(
    <Fragment>
          <h2>Resultado de búsqueda</h2>
          <div className="jobs-listings"></div>          
    </Fragment>
  )
} */






function App() {

  const [filtros, setFiltros] = useState({
    technology: '',
    location:'',
    experienceLevel:''
  })
  const [textoAFiltrar, setTextoAFiltrar] = useState('')
  const [actualPagina, setActualPagina ] = useState(1)

  const jobsFilteredByFiltros = jobsData.filter(job => {
    return (
      (filtros.technology === '' || job.data.technology === filtros.technology )
    )
  })
  

  const jobsConTextoFiltrado = textoAFiltrar === ''
    ? jobsFilteredByFiltros
    : jobsFilteredByFiltros.filter(job => {
      return job.titulo.toLowerCase().includes(textoAFiltrar.toLowerCase())
    })

  const totalPaginas = Math.ceil(jobsData.length / RESULTADOS_POR_PAG)

  const paginaResultados = jobsConTextoFiltrado.slice(
    (actualPagina - 1) * RESULTADOS_POR_PAG, // pagina 1 -> 0, Pagina 2 -> 5, pagina -> 10
    actualPagina * RESULTADOS_POR_PAG
  )

  const handlePageChange = (pagina) => {
    console.log('Cambiando la página:', pagina);
    setActualPagina(pagina)    
  }

  const handleSearch = (filtros) => {
    setFiltros(filtros)
    setActualPagina(1)
  }

  const handleTextFilter = (nuevoTextoToFiltrar) => {
    setTextoAFiltrar(nuevoTextoToFiltrar)
    setActualPagina(1)
  }

  return (
    <>      
      <Header />
    
    <main >
      <SearchFormSection onSearch={handleSearch} onTextFilter={handleTextFilter} />

      <section>
        <JobListings jobs={paginaResultados} />
        <Paginacion paginaActual={actualPagina} totalPaginas={totalPaginas} onPageChange={handlePageChange} />
      </section>

    </main>

    <Footer />
    </>
  )
}

export default App
