import { log } from 'node:console'
import { readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'

//1.Recuperar la carpeta a listar
const dir = process.argv[2] ?? '.'

// 2.Formateo simple de tamaños
const formatBytes = (size) => {
    if (size < 1024) return `${size} B`
    return `${(size / 1024).toFixed(2)} KB`
}

// 3.Leer los nombres sin info
const files = await readdir(dir)
console.log(files)

// 4. Recuperar la info de cada file
const entries = await Promise.all(
    files.map(async (name) => {
        const fullPath = join(dir, name)
        const info = await stat(fullPath)

        return {
            name,
            isDir: info.isDirectory(),
            size: formatBytes(info.size)
        }
    })
)



// sort
//1.que aparezcan primero las carpetas

const carpetas = entries.filter(c => c.isDir).sort((a, b) => a.name.localeCompare(b.name));
const archivos = entries.filter(c => !c.isDir).sort((a, b) => a.name.localeCompare(b.name));

// UNIR rESULTADO

const sortedEntries = [...carpetas, ...archivos];



for (const entry of sortedEntries) {
    // renderizar la informacion
    const icon = entry.isDir ? '📂' : '📃'
    const size = entry.isDir ? '-' : `${entry.size}`
    console.log(`${icon} ${entry.name.padEnd(25)}   ${entry.size}`);
    
}