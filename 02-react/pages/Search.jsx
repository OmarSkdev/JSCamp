import { Fragment, useEffect, useState } from "react"

import { Paginacion } from "../components/Paginacion"
import { JobListings } from "../components/JobListings"
import jobsData from "../src/data.json"
import { SearchFormSection } from "../components/SearchFormSection"


const RESULTADOS_POR_PAG = 4



export function SearchPage() {

  const [filtros, setFiltros] = useState({
    //search:'',
    technology: '',
    location:'',
    experienceLevel:''
  })
  const [textoAFiltrar, setTextoAFiltrar] = useState('')
  const [actualPagina, setActualPagina ] = useState(1)

  const jobsFilteredByFiltros = jobsData.filter(job => {
    return (
      (filtros.technology === '' || job.data.technology === filtros.technology) &&
      (filtros.location === '' || job.data.modalidad === filtros.location)    
    )
  })  

   

  const jobsConTextoFiltrado = textoAFiltrar === ''
    
    ? jobsFilteredByFiltros 
    : jobsFilteredByFiltros.filter(job => {
        return job.titulo.toLowerCase().includes(textoAFiltrar.toLowerCase()) 
    })
    
  const totalResult = jobsConTextoFiltrado.length    
  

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

  useEffect(() =>{
    document.title = `Resultados: ${jobsConTextoFiltrado.length}, Página ${actualPagina} -DevJobs`
  }, [jobsConTextoFiltrado, actualPagina])


  /* useEffect(() => {
    //Suscripción a un envento
    const handleResize = () => {
      console.log('ventana redimensionada');
      console.log(window.innerHeight, window.innerWidth);
    }
      window.addEventListener('resize', handleResize)

    //Limpieza se ejecuta antes de desmontar o re -ejecutar
    return () => {
      window.removeEventListener('resize', handleResize)
    }
      
    
  },[]) */

  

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

  return (
    <>    
    <main >
      <SearchFormSection onSearch={handleSearch} onTextFilter={handleTextFilter} onReset={handleReset} />

      {/* Contador resultados*/}
      <div className="resultados-sumario">
        <p>
            Se encontraron <strong>{totalResult}</strong>trabajos
            {textoAFiltrar && ` para "${textoAFiltrar}"`}
        </p>
      </div>
      <section>
        <JobListings jobs={paginaResultados} />
        <Paginacion paginaActual={actualPagina} totalPaginas={totalPaginas} 
          onPageChange={handlePageChange}         
        />
      </section>
    </main>    
    </>
  )
}


