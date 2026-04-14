import { Router } from 'express'
import { TrabajosController } from '../controllers/trabajos'

const trabajosRouter = Router()

trabajosRouter.get('/', TrabajosController.getTodos) // TrabajosController.getTodos es una función que se ejecutará cuando se haga una solicitud GET a la ruta '/trabajos'
trabajosRouter.get('/:id', TrabajosController.getPorId)
trabajosRouter.post('/', TrabajosController.crear)
trabajosRouter.put('/:id', TrabajosController.actualizar) //Reemplazar todo el recurso
trabajosRouter.patch('/:id', TrabajosController.actualizarParcial) //Actualizar parcialmente el recurso
trabajosRouter.delete('/:id', TrabajosController.eliminar)
    




    



