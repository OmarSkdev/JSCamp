import { useEffect, useState} from "react"

import { Paginacion } from "../components/Paginacion"
import { JobListings } from "../components/JobListings"
import { SearchFormSection } from "../components/SearchFormSection"
import { useRouter } from "../src/hooks/useRouter"

const RESULTADOS_POR_PAG = 4

const useFilters = () => {
  const [filtros, setFiltros] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return {
      technology: params.get('technology') || '',
      location: params.get('type') || '',
      experienceLevel: params.get('level') || ''
    }
  })
  const [textoAFiltrar, setTextoAFiltrar] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('text') || ''
  })
  const [actualPagina, setActualPagina ] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const page = Number(params.get('page'))
    return Number.isNaN(page) ? page : 1
  })

  const [jobs, setJobs] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)

  const { navegarA } = useRouter()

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

  useEffect(() => {
    const params = new URLSearchParams()

    if (textoAFiltrar) params.append('text', textoAFiltrar)
    if (filtros.technology) params.append('technology', filtros.technology)
    if (filtros.location) params.append('location', filtros.location)
    if (filtros.experienceLevel) params.append('nivel', filtros.experienceLevel)

    if (actualPagina > 1) params.append('page', actualPagina)

    const newUrl = params.toString()
      ? `${window.location.pathname}?${params.toString()}`
      : window.location.pathname

    navegarA(newUrl)

  }, [filtros, actualPagina, textoAFiltrar, navegarA])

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
    textoAFiltrar,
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
    textoAFiltrar,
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
      initialText={textoAFiltrar}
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

