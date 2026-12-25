import http from 'node:http'
import {serveFile} from './fileHandlers/serveFile.js'


const PORT = 9020

const server = http.createServer(async (req, res)=>{

    if(req.url === '/' && req.method === "GET")
    {
        await serveFile('index.html', 200, res)
    }
    else
    {
        try{

            await serveFile(req.url, 200, res)

        } catch(err) {
            if(err.code === 'ENOENT') {
                await serveFile('404Error.html', 404, res)
            }
            else{
                res.statusCode = 500
                res.end('Internal Server Error.')
            }
        }
    }
})

server.listen(PORT)