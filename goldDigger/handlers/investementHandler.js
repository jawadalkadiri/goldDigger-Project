export async function investementHandler(req,res){
   let body = ''
   for await(let chunks of req){
    body += chunks
   }

   const data = JSON.parse(body)
   return data
}