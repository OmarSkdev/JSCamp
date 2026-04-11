import express from 'express'
import { DEFAULTS } from './config'
import { trabajosRouter } from './routes/trabajos'
import { corsMiddleware } from './middlewares'

const PORT = process.env.PORT ?? DEFAULTS.PORT
const app = express()

app.use(corsMiddleware())
app.use(express.json()) // Middleware para parsear JSON en el cuerpo de las solicitudes 

app.use('/trabajos', trabajosRouter)

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
})

