import fs from 'node:fs/promises'
import path from 'node:path'
import { publicDirectoryPath } from '../../public/publicFileDirectory.js'
import { getContentType } from './getContentType.js'

export async function serveFile(fileName, statusCode, res)
{
    const filePath = path.join(publicDirectoryPath, fileName)
    const contentType = getContentType(filePath)
    const dataToBeServed = await fs.readFile(filePath)
    res.statusCode = statusCode
    console.log(`Content-Type set to: ${contentType}`)
    res.setHeader('Content-Type', contentType)
    res.end(dataToBeServed)
}