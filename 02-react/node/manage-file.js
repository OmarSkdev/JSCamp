import { log } from 'node:console'
import { readFile } from 'node:fs/promises'
import { writeFile } from 'node:fs/promises'
import { mkdir } from 'node:fs/promises'
import { join, basename, extname} from 'node:path'


const content = await readFile('archivo.txt', 'utf-8')
console.log(content);

const outputDir = join('output', 'files', 'documents')
await mkdir(outputDir, { recursive: true })

const mayusContenido = content.toUpperCase()
const outputFilePath = join(outputDir, 'archivo-uppercase.txt')
console.log('la extension es : ', extname(outputFilePath));
console.log('el nombre del archivo es : ', basename(outputFilePath));



/* await writeFile('./archivo2.txt', mayusContenido)
console.log('mayusculas creado')
 */
// await mkdir('output/files/documents', { recursive: true })
await writeFile(outputFilePath, mayusContenido)