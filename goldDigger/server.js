import http from 'node:http'
import path, { dirname } from 'node:path'
import fs from 'node:fs/promises';
import { sendResponse } from './utils/sendResponse.js'
import { getContentType } from './utils/getContentType.js' 
import { getCurrentPrice } from './utils/getCurrentPrice.js'
import { investementCalculation } from './utils/investementCalculation.js';
import { investementHandler  } from './public/handlers/investementHandler.js';


const PORT = 8000;



const server = http.createServer(async (req,res)=>{
    if(!req.url.startsWith('/price')){
    try{
    const dirname = import.meta.dirname

    const filePath = req.url === "/" ? 'index.html' : req.url;

    const pagePath = path.join(dirname,'public',filePath)

    const ext = path.extname(pagePath)

    const contentType = getContentType(ext)

    const content = await fs.readFile(pagePath)

    sendResponse(res,200,contentType ,content)
    }catch(err){
      
        const pagePath = path.join('public','404.html')
        const content = await fs.readFile(pagePath)
        sendResponse(res,404,"text/html",content)
    }
}
    else if(req.url.startsWith('/price')){

        const currentPrice = getCurrentPrice()
        sendResponse(res,200,'application/json',JSON.stringify({price : currentPrice}))

    }

    else if(req.url.startsWith('/investAmount') && req.method === "GET"){

        const ouncesRecived = investementCalculation();
        sendResponse(res,200,'application/json',JSON.stringify({ouncesAmount : ouncesRecived}))
    }
    else if(req.url.startsWith('/investAmount') && req.method === "POST"){
        investementHandler(req,res)
    }
})

server.listen(PORT,()=>{console.log("Connected To Port 8000")})