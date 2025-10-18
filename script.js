// const botones = document.querySelectorAll('.button-apply-job')

/* boton.addEventListener('click', ()=> {
    alert('Gracias por tu interés. Pronto nos pondremos en contacto contigo.')
}) */
/* botones.forEach(boton => {
    boton.addEventListener('click', function() {
    boton.textContent = "¡Aplicado!"
    // boton.style.backgroundColor = '#4caf50' 
    boton.classList.add('is-applied')
    boton.disabled = true
})
}) */

/* USAR COMPONENTE PADRE */
/* const jobsListingSection = document.querySelector('.jobs-listings')

jobsListingSection?.addEventListener('click', function(event) {
    const element = event.target

    if (element.classList.contains('button-apply-job')) {
        element.textContent = '¡Aplicado!'
        element.classList.add('is-applied')
        element.disabled = true
    }
}) */

const filterLocation = document.querySelector('#filter-location')
const mensaje = document.querySelector('#filter-selected-value')
const jobs = document.querySelectorAll('.job-listing-card')

filterLocation.addEventListener('change', function() {
    // console.log(filterLocation.value);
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



/* const searchInput = document.querySelector('#empleos-search-input')

searchInput.addEventListener('input', function() {
    console.log(searchInput.value);
    
})

searchInput.addEventListener('blur', function() {
    console.log('se dispara cuando el campo pierde el foco');
    
})

const searchForm = document.querySelector('#empleos-search-form')

searchForm.addEventListener('submit', function(event) {
    //evitar el comportamiento por defecto
    event.preventDefault()
    console.log('submit');    
})

document.addEventListener('keydown', function(event){
    console.log('tecla presionada:', event.key);
    console.log('esta pulsada la tecla shift:', event.shiftKey);
    console.log('esta pulsada la tecla ctrl:', event.ctrlKey);
    console.log('esta pulsada la tecla alt:', event.altKey);

    
    
}) */