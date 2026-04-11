import { Router } from 'express'
import { TrabajosController } from '../controllers/trabajos'

const trabajosRouter = Router()

trabajosRouter.get('/', TrabajosController.getTodos) // TrabajosController.getTodos es una función que se ejecutará cuando se haga una solicitud GET a la ruta '/trabajos'
trabajosRouter.get('/:id', (req, res) => {
    
})

trabajosRouter.post('/', (req, res) => {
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
trabajosRouter.put('/:id', (req, res) => {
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

    
trabajosRouter.patch('/:id', (req, res) => {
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

trabajosRouter.delete('/:id', (req, res) => {
    const { id } = req.params

    const trabajoIndex = trabajos.findIndex(trabajo => trabajo.id === id)

    if (trabajoIndex === -1) {
        return res.status(404).json({ error: 'Trabajo no encontrado' })
    }

    trabajos.splice(trabajoIndex, 1)

    return res.json({ message: 'Trabajo eliminado' })
})

