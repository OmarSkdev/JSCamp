const filterLocation = document.querySelector('#filter-location')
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