import { useId, useState } from "react"

let timeoutID= null

const useSearchForm = ({ idTechnology, idLocation, idExperienciaNivel, onSearch, onTextFilter }) => {
    
    const [ searchText, setSearchText ] = useState("")

    const handleSumbit = (event) => {
        console.log('submit')
        event.preventDefault()
        //event.target !== event.currentTarget
        const dataForm = new FormData(event.currentTarget)

        /* if (event.target.name === idText)
        {
            return
        } */

        const filtros = {            
            technology: dataForm.get(idTechnology),
            location: dataForm.get(idLocation),
            experienceLevel: dataForm.get(idExperienciaNivel)
        }
        //console.log(filtros);
        onSearch(filtros)    
    }

    const handleTextChange = (event) => {
        const texto = event.target.value
        setSearchText(texto) // actualizamos en input inmediatamente

        //DEBOUNCE: cancelar el timeOut anterior
        if (timeoutID) {
            clearTimeout(timeoutID)
        }        
        timeoutID = setTimeout(() => {
            onTextFilter(texto)
        }, 500)
        
    }

    return {
        searchText,
        handleSumbit,
        handleTextChange
    }
}

export function SearchFormSection({ onSearch, onTextFilter }) {

    const idText = useId()
    const idTechnology = useId()
    const idLocation = useId()
    const idExperienciaNivel = useId()

    //Estado para saber qué campo está activo
    const {
         
         handleSumbit, 
         handleTextChange } 
         = useSearchForm({ idTechnology, idLocation, idExperienciaNivel, onSearch, onTextFilter })

    

    const handleReset = () => {
        //Resetear el formulario
        document.querySelector('#empleos-search-form').reset()
        //Notificar al Padre
        onReset()
    }


    return (
        <form onChange={handleSumbit} id="empleos-search-form" role="search">
            <div className="search-bar" id="search-bar">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-search">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                    <path d="M21 21l-6 -6" />
                </svg>

                <input
                    name={idText} 
                    id={idText} 
                    type="text"
                    placeholder="Buscar trabajos, empresas o habilidades"
                    onChange={handleTextChange}
                    // onFocus={() => setFocusedField('search')}
                    // onBlur={() => console.log('El input perdió el foco')}
                    /* onBlur={() => setFocusedField(null)}
                    style={{
                        borderColor: focusedField === 'search' ? '#4f46e5' : '#d1d5db',
                        outline: focusedField === 'search' ? '2px solid #4f46e5' : 'none',
                    }} */
                    
                />
                {/* <button type="button" className="btn-secondary" onClick={handleReset}>
                    Limpiar filtros
                </button> */}
            </div>

            <div className="search-filters">
                <select name={idTechnology} id="filter-technology">
                    <option value="">Tecnología</option>
                    <optgroup label="Tecnologías populares">
                        <option value="javascript">JavaScript</option>
                        <option value="python">Python</option>
                        <option value="react">React</option>
                        <option value="nodejs">Node.js</option>
                    </optgroup>
                    <option value="java">Java</option>
                    <hr />
                    <option value="csharp">C#</option>
                    <option value="c">C</option>
                    <option value="c++">C++</option>
                    <hr />
                    <option value="ruby">Ruby</option>
                    <option value="php">PHP</option>
                </select>

                <select name={idLocation} id="filter-location">
                    <option value="">Ubicación</option>
                    <option value="remoto">Remoto</option>
                    <option value="cdmx">Ciudad de México</option>
                    <option value="guadalajara">Guadalajara</option>
                    <option value="monterrey">Monterrey</option>
                    <option value="barcelona">Barcelona</option>
                </select>

                <select name={idExperienciaNivel} id="filter-experience-level">
                    <option value="">Nivel de experiencia</option>
                    <option value="junior">Junior</option>
                    <option value="mid">Mid-level</option>
                    <option value="senior">Senior</option>
                    <option value="lead">Lead</option>
                </select>
            </div>
        </form>
    )
}