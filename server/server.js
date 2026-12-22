import http from 'node:http'
import {serveFile} from './fileHandlers/serveFile.js'

const PORT = 9020

const server = http.createServer(async (req, res)=>{

    if(req.url === '/' && req.method === "GET")
    {
        serveFile('index.html', 200, res)
    }
    else
    {
        serveFile('404Error.html', 404, res)
    }
})

server.listen(PORT)