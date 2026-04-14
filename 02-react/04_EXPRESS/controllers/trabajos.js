import { data } from "react-router"
import { ModeloTrabajo } from "../models/trabajo"

export class TrabajosController {
    static async getTodos(req, res) {
        const { text, titulo, level, limit=DEFAULTS.LIMITE_PAGINACION, technology, offset=DEFAULTS.LIMITE_OFFSET } = req.query

        const trabajos = await ModeloTrabajo.getTodos({ text, titulo, level, limit, technology, offset })    

        const limitNumero = Number(limit)
        const offsetNumero = Number(offset)

        return res.json({ data: trabajos, total: trabajos.length, limit: limitNumero, offset: offsetNumero })
}

    static async getPorId(req, res) {
        const { id } = req.params

        const trabajo = await ModeloTrabajo.getPorId(id)

        if (!trabajo) {
            return res.status(404).json({ error: 'Trabajo no encontrado' })
    }
    return res.json(trabajo)           
}

    static async crear(req, res) { 
        const { titulo, empresa, ubicacion, data } = req.body

        const nuevoTrabajo = await ModeloTrabajo.crear({ titulo, empresa, ubicacion, data })
        return res.status(201).json(nuevoTrabajo)
    }  
    
    static async actualizar(req, res) {
        const { id } = req.params
        const { titulo, empresa, ubicacion, data } = req.body
        const trabajoActualizado = await ModeloTrabajo.actualizar(id, { titulo, empresa, ubicacion, data })

        if (!trabajoActualizado) {
            return res.status(404).json({ error: 'Trabajo no encontrado' })
        }
        return res.json(trabajoActualizado)
    }

    static async actualizarParcial(req, res) {
        const { id } = req.params
        const { titulo, empresa, ubicacion, data } = req.body
        const trabajoActualizado = await ModeloTrabajo.actualizarParcial(id, { titulo, empresa, ubicacion, data })          
        if (!trabajoActualizado) {
            return res.status(404).json({ error: 'Trabajo no encontrado' })
        }
        return res.json(trabajoActualizado)
    }
    
    static async eliminar(req, res) {
        const { id } = req.params
        const trabajoEliminado = await ModeloTrabajo.eliminar(id)   
        
        if (!trabajoEliminado) {
            return res.status(404).json({ error: 'Trabajo no encontrado' })
        }
        return res.json({ message: 'Trabajo eliminado correctamente' })        
}
}
