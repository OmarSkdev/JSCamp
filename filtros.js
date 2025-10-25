const filterLocation = document.querySelector('#filter-location')
const filtrarTecno = document.querySelector('#filter-technology')
const filtrarNivel = document.querySelector('#experience-level')


const mensaje = document.querySelector('#filter-selected-value')


filterLocation.addEventListener('change', function() {
    // console.log(filterLocation.value);
    const jobs = document.querySelectorAll('.job-listing-card')
    const selectedValue = filterLocation.value

    if(selectedValue) {
        mensaje.textContent =`has seleccionado: ${selectedValue}`
    }
    else {
        mensaje.textContent= ''
    }

    jobs.forEach(job => {
        // forma nativa
        //const modalidad =job.dataset.modalidad
        const modalidad = job.getAttribute('data-modalidad')
        /* if (selectedValue === '' || selectedValue === modalidad) {
            job.style.display = 'flex'
        } else {
            job.style.display = 'none'
        } */
        /* if (selectedValue === '' || selectedValue === modalidad) {
            job.classList.remove('is-hidden')
        } else {
            job.classList.add('is-hidden')
        }  */
        const isShown = selectedValue === '' || selectedValue === modalidad
        job.classList.toggle('is-hidden', isShown === false )        
    })    
})

filtrarTecno.addEventListener('change', function() {
    const jobs = document.querySelectorAll('.job-listing-card')
    const selectedValue = filtrarTecno.value

    /* if(selectedValue) {
        mensaje.textContent =`has seleccionado: ${selectedValue}`
    }
    else {
        mensaje.textContent= ''
    } */

    jobs.forEach(job => {
        const tecnologia = job.getAttribute('data-technology')
        const isShown = selectedValue === '' || selectedValue === tecnologia
        job.classList.toggle('is-hidden', isShown === false )       
    }) 
})

filtrarNivel.addEventListener('change', function() {
    const jobs = document.querySelectorAll('.job-listing-card')
    const selectedValue = filtrarNivel.value

    jobs.forEach(job => {
        const nivel = job.getAttribute('data-nivel')
        const isShown = selectedValue === '' || selectedValue === nivel
        job.classList.toggle('is-hidden', isShown === false ) 
    })
})





const buscar = document.querySelector('#empleos-search-input')
buscar.addEventListener('keyup', function() {
    //console.log(filtroEmpleo.value);
    const buscarValor = buscar.value.toLowerCase().trim()
    const trabajos = document.querySelectorAll('.job-listing-card')
    
    trabajos.forEach(job => {
        const jobText = job.textContent.toLowerCase()
        const isShown = jobText.includes(buscarValor)
        job.classList.toggle('is-hidden', !isShown)

    })
    
})