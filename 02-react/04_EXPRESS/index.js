import express, { request, response } from 'express'
import cors from 'cors'
import trabajos from './trabajos.json' with { type: 'json' }
import { DEFAULTS } from './config.js'

const PORT = process.env.PORT ?? DEFAULTS.PORT
const app = express()

const ACCEPTED_ORIGINS = [
    'http://localhost:3000',
    'http://localhost:5173'
]

// Habilitamos CORS para todos los orígenes
app.use(cors({
    origin: (origin, callback) => {
        if (ACCEPTED_ORIGINS.includes(origin)) {
            return callback(null, true)
        } 
        return callback(new Error('Origen no permitido por CORS'))
    }
}
)

// Registramos el middleware globalmente
app.use(express.json()) // Middleware para parsear JSON en el cuerpo de las solicitudes 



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

app.get('/trabajos', (req, res) => {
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

app.get('/trabajos/:id', (req, res) => {
    const { id } = req.params

    const trabajo = trabajos.find(trabajo => trabajo.id === id)

    if (!trabajo) {
        return res.status(404).json({ error: 'Trabajo no encontrado' })
    }

    return res.json(trabajo)    
})

app.post('/trabajos', (req, res) => {
    const { titulo, empresa, ubicacion, data } = req.body

    const nuevoTrabajo = {
        id: crypto.randomUUID(),
        titulo,
        empresa,
        ubicacion,
        data
    }

    trabajos.push(nuevoTrabajo)
    
    return res.status(201).json(nuevoTrabajo)
})

//Reemplazar todo el recurso
app.put('/trabajos/:id', (req, res) => {
    const { id } = req.params
    const { titulo, empresa, ubicacion, data } = req.body

    const trabajoIndex = trabajos.findIndex(trabajo => trabajo.id === id)

    if (trabajoIndex === -1) {
        return res.status(404).json({ error: 'Trabajo no encontrado' })
    }
    const trabajoActualizado = { id, titulo, empresa, ubicacion, data }

    trabajos[trabajoIndex] = trabajoActualizado
    return res.json(trabajoActualizado)
})

    
app.patch('/trabajos/:id', (req, res) => {
    const { id } = req.params
    const { titulo, empresa, ubicacion, data } = req.body

    const trabajoIndex = trabajos.findIndex(trabajo => trabajo.id === id)

    if (trabajoIndex === -1) {
        return res.status(404).json({ error: 'Trabajo no encontrado' })
    }

    trabajos[trabajoIndex] = { ...trabajos[trabajoIndex], titulo, empresa, ubicacion, data }

    // Guardamos el resultado en el array
    trabajoActualizado = trabajos[trabajoIndex]

    return res.json(trabajoActualizado)
})

app.delete('/trabajos/:id', (req, res) => {
    const { id } = req.params

    const trabajoIndex = trabajos.findIndex(trabajo => trabajo.id === id)

    if (trabajoIndex === -1) {
        return res.status(404).json({ error: 'Trabajo no encontrado' })
    }

    trabajos.splice(trabajoIndex, 1)

    return res.json({ message: 'Trabajo eliminado' })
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