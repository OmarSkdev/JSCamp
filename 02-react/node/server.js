import { createServer } from 'node:http'

const puerto = 3000

const servidor = createServer((req, res ) => {
    res.end('Hola desde Node')
}) 

servidor.listen(puerto, () => {
    console.log(`Servidor corriendo en el puerto: ${puerto}`);    
})