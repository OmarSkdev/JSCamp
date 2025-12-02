import { Fragment, useEffect, useState } from "react"

import { Paginacion } from "../components/Paginacion"
import { JobListings } from "../components/JobListings"
import { SearchFormSection } from "../components/SearchFormSection"

const RESULTADOS_POR_PAG = 4

const useFilters = () => {
  const [filtros, setFiltros] = useState({
    //search:'',
    technology: '',
    location:'',
    experienceLevel:''
  })
  const [textoAFiltrar, setTextoAFiltrar] = useState('')
  const [actualPagina, setActualPagina ] = useState(1)

  const [jobs, setJobs] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)  

  useEffect(() => {
    async function fetchJobs() {
      try {
        setLoading(true)

        const params = new URLSearchParams()
        if (textoAFiltrar) params.append('text', textoAFiltrar)
        if (filtros.technology) params.append('technology', filtros.technology)
        if (filtros.location) params.append('location', filtros.location)
        if (filtros.experienceLevel) params.append('nivel', filtros.experienceLevel)

        const offset = (actualPagina - 1) * RESULTADOS_POR_PAG
        params.append('limit', RESULTADOS_POR_PAG)
        params.append('offset', offset)
        
        const queryParams = params.toString()

        const respuesta = await fetch(`https://jscamp-api.vercel.app/api/jobs?${queryParams}`)
        const json = await respuesta.json()
        setJobs(json.data)
        setTotal(json.total)

      } catch (error) {
        console.error('Error fetching jobs:', error)      
      } finally {
        setLoading(false)
      }
    }
    fetchJobs()
  }, [filtros, textoAFiltrar, actualPagina])

  const totalPaginas = Math.ceil(total / RESULTADOS_POR_PAG)

  /* const paginaResultados = jobsConTextoFiltrado.slice(
    (actualPagina - 1) * RESULTADOS_POR_PAG, // pagina 1 -> 0, Pagina 2 -> 5, pagina -> 10
    actualPagina * RESULTADOS_POR_PAG
  ) */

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

  const handleReset = () => {
    setFiltros({
      technology: '',
      location: '',

    })
    setTextoAFiltrar('')
    setActualPagina(1)
  }

  return {
    jobs,
    // paginaResultados,
    total,
    totalPaginas,
    actualPagina,
    handlePageChange,
    handleSearch,
    handleTextFilter,
    handleReset    
  }
}

export function SearchPage() {

  const {
    jobs,
    total,
    loading,
    jobsConTextoFiltrado,
    paginaResultados,
    totalPaginas,
    actualPagina,
    handlePageChange,
    handleSearch,
    handleTextFilter,
    handleReset
    
  } = useFilters()

  const titulo = loading
  ? `Cargando... - DevJobs`
  : `Resultados: ${total}, Página ${actualPagina} -DevJobs` 

  

  return (
    <>    
    <main >
      <title>{titulo}</title>
      <SearchFormSection 
      onSearch={handleSearch} 
      onTextFilter={handleTextFilter} 
      onReset={handleReset} />

      {/* Contador resultados*/}
      {/* <div className="resultados-sumario">
        <p>
            Se encontraron <strong>{totalResult}</strong>trabajos
            {textoAFiltrar && ` para "${textoAFiltrar}"`}
        </p>
      </div> */}
      <section>
        <h2 style={{textAlign:'center'}}>Resultados de Búsqueda</h2>
        {
          loading ? <p>Cargando empleos ...</p>
          : <JobListings jobs={jobs} />
        }        
        <Paginacion paginaActual={actualPagina} totalPaginas={totalPaginas} 
          onPageChange={handlePageChange}         
        />
      </section>
    </main>    
    </>
  )
}

