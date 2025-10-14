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
const jobsListingSection = document.querySelector('.jobs-listings')

jobsListingSection.addEventListener('click', function(event) {
    const element = event.target

    if (element.classList.contains('button-apply-job')) {
        element.textContent = '¡Aplicado!'
        element.classList.add('is-applied')
        element.disabled = true
    }
})
