export async function investementHandler(req,res){
   let body = ''
   for await(let chunk of req){
    body += chunk
   }

   const amount = JSON.parse(body)
   return amount
}