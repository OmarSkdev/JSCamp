import express, { request, response } from 'express'
import trabajos from './trabajos.json' with { type: 'json' }
import { DEFAULTS } from './config.js'

const PORT = process.env.PORT ?? DEFAULTS.PORT
const app = express()



app.use((request, response, next) => {
    const timeString = new Date().toLocaleTimeString()
    console.log(`[${timeString}] ${request.method} ${request.url}`);

    next()
    
})

const previoMiddlewareHome = (request, response, next) => {
    const fecha = new Date().toDateString()
    console.log(`[${fecha}]`);    
    console.log('Ejecutando Middleware previo a la ruta /');
    next()    
}

app.get('/', previoMiddlewareHome, (request, response) => {
    response.send('<h1>Hola Mundo</h1>')
})

app.get('/health', (request, response) => {
    return response.json({
        status: 'ok',
        uptime: process.uptime()
    })
})

app.get('/get-trabajos', (req, res) => {
    const { text, titulo,level, limit=DEFAULTS.LIMITE_PAGINACION, technology, offset=DEFAULTS.LIMITE_OFFSET } = req.query

    let filteredTrabajos = trabajos

    if (text) { 
        const buscarTermino = text.toLowerCase()
        filteredTrabajos = filteredTrabajos.filter(trabajo => 
            trabajo.titulo.toLowerCase().includes(buscarTermino) || trabajo.descripcion.toLowerCase().includes(buscarTermino)
        )
    }
    return res.json(filteredTrabajos)
})

app.get('/get-un-trabajo/:id', (req, res) => {
    const { id } = req.params

    const idNum = Number(id)
    return res.json({
        trabajo: { id:idNum, title: `Trabajo con id ${id}`}
    })
})

app.get('/a{b}cd', (req, res) => {
    return res.send('abcd o acd')
})

app.get('/bb*bb', (req, res) => {
    return res.send('bb*bb')
})

// rutas mas largas
app.get('/file/*filename', (req, res) => {
    return res.send('file/*filename')
})

// Usar Regex
app.get(/.*ORG$/, (req, res) => {
    return res.send('termina con ORG')
})

app.listen(PORT, () => {
    console.log(`Servidor levantado en http://localhost:${PORT}`);    
})