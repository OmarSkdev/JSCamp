import { createServer } from 'node:http'
import { uptime } from 'node:process'
import { json } from 'node:stream/consumers'
import { randomUUID } from 'node:crypto'

process.loadEnvFile()

const puerto = process.env.PORT ?? 3000

function sendJson(res, statusCode, data) {
    res.statusCode = statusCode
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.end(JSON.stringify(data))
}

const usuarios = [
     { id: 1, name: 'Alice'},
     { id: 2, name: 'Bob'},
]

const servidor = createServer(async(req, res ) => {
    const { method, url } = req

    const [pathname, querystring] = url.split('?')

    const searchParams = new URLSearchParams(querystring)
    console.log(searchParams.get('limit'))
    
    

    if (method === 'GET') {
        if (pathname === '/usuarios') {
            const limit = Number(searchParams.get('limit')) || usuarios.length
            const offset = Number(searchParams.get('offset')) || 0

            const paginadoUsuarios = usuarios.slice(offset, offset + limit)

            return sendJson(res, 200, paginadoUsuarios)
        }

        if (url === '/health') {
            return sendJson(res, 200, { status: 'OK', uptime: process.uptime() })
        }
    } 

    if (method === 'POST') {
        if (url === '/usuarios') {
            const body = await json(req)
            console.log(body);

            if (!body || !body.name) {
                return sendJson(res, 400, { error: 'Nombre es requerido'})
            }

            const nuevoUsuario = {
                name: body.name,
                id: randomUUID(),
            }

            usuarios.push(nuevoUsuario)
            
            return sendJson(res, 201, { message : "USUARIO CREADO"})
        }
    }

/*     if (req.url === '/') {
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        return res.end('Hola desde Node 👌')
    } */    

    return sendJson(res, 404, {error: 'No encontrado'})    
}) 

servidor.listen(puerto, () => {
    console.log(`Servidor corriendo en http://localhost:${puerto}`);    
})