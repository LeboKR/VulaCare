import fs from 'node:fs/promises'
import path from 'node:path'
import { publicDirectoryPath } from '../../public/publicFileDirectory.js'

export async function serveFile(fileName, statusCode, res)
{
    const filePath = path.join(publicDirectoryPath, fileName)
    const dataToBeServed = await fs.readFile(filePath, 'utf8')
    res.statusCode = statusCode
    res.end(dataToBeServed)
}