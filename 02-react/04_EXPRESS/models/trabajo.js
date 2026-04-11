import trabajos from '../data/trabajos.json' with { type: 'json' }

export class ModeloTrabajo {
    static async getTodos({ text, titulo, level, limit=DEFAULTS.LIMITE_PAGINACION, technology, offset=DEFAULTS.LIMITE_OFFSET }) {
        let filteredTrabajos = trabajos

        if (text) {
            const buscarTermino = text.toLowerCase()
            filteredTrabajos = filteredTrabajos.filter(trabajo => 
                trabajo.titulo.toLowerCase().includes(buscarTermino) || trabajo.descripcion.toLowerCase().includes(buscarTermino)
            )
        }

        if (technology) {
            filteredTrabajos = filteredTrabajos.filter(trabajo => 
                trabajo.technologies.includes(technology)
            )
        }

        const limitNumero = Number(limit)
        const offsetNumero = Number(offset)
        const paginatedTrabajos = filteredTrabajos.slice(offsetNumero, offsetNumero + limitNumero)

        return paginatedTrabajos
    }

    static async crear({ titulo, empresa, ubicacion, data }) {
        const nuevoTrabajo = {
            id: crypto.randomUUID(),
            titulo,
            empresa,
            ubicacion,
            data
        }

        trabajos.push(nuevoTrabajo)
        return nuevoTrabajo
    }

    static async getPorId(id) {
        const trabajo = trabajos.find(trabajo => trabajo.id === id)
        return trabajo
    }

    static async actualizar(id, { titulo, empresa, ubicacion, data }) {
        const trabajoIndex = trabajos.findIndex(trabajo => trabajo.id === id)
        if (trabajoIndex === -1) {
            return null
        }
        trabajos[trabajoIndex] = { ...trabajos[trabajoIndex], titulo, empresa, ubicacion, data }
        return trabajos[trabajoIndex]
    }

    static async eliminar(id) {
        const trabajoIndex = trabajos.findIndex(trabajo => trabajo.id === id)
        if (trabajoIndex === -1) {
            return null
        }
        const [trabajoEliminado] = trabajos.splice(trabajoIndex, 1)
        return trabajoEliminado
    }
}