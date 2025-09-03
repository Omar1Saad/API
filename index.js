const http = require("http");
const url = require("url");
let count = 1
let items = [];
const server = http.createServer((req, res)=>{
    const parsedUrl = url.parse(req.url, true);
    const {pathname, query} = parsedUrl;
    if(req.method === 'POST' && pathname === "/items" ){
        let body = "";
        req.on("data", (chunk)=>{
            body += chunk;
        })
        req.on('end', ()=>{
            try{
                const data = JSON.parse(body);
                if(!data.name)throw new Error("Name doesn't exist");
                if(!data.price)throw new Error("Price doesn't exist");
                if(!data.description)throw new Error("Description doesn't exist");
                if(!data.stock)throw new Error("Stock doesn't exist");
                if(typeof data.stock !== 'number' || typeof data.price !== 'number')throw new Error("Invalid Input!");

                const item = {id:count, name:data.name, price:data.price, description:data.description, stock:data.stock};
                count++
                items.push(item);
                res.writeHead(201);
                res.end(JSON.stringify(item))
            }catch(e){
                res.writeHead(401);
                res.end(e.message)
            }
        })
    }
    if(req.method === 'GET' && pathname === "/items" ){
        req.on("data", (chunk)=>{
        })
        req.on('end', ()=>{
            try{
                res.writeHead(201);
                return res.end(JSON.stringify(items))

            }catch(e){
                res.writeHead(401);
                res.end(e.message)
            }
        })
    }
    if(req.method === 'PATCH' && pathname === "/items" ){
        let body = "";
        req.on("data", (chunk)=>{
            body += chunk;
        })
        req.on('end', ()=>{
            try{
                const data = JSON.parse(body);

                if(!query.id) throw new Error("ID not exist!")
                if(!data) throw new Error("Data not exist!")

                if(data.price && typeof data.price !== 'number' || data.stock && typeof data.stock !== 'number')
                    throw new Error("Invalid Input!");
                let foundItem = false
                items.map((item)=>{
                    if(item.id === +query.id){
                        item.name = data.name || item.name
                        item.price = data.price || item.price
                        item.description = data.description || item.description
                        item.stock = data.stock || item.stock
                        foundItem = true
                        res.writeHead(201);
                        res.end(JSON.stringify(item))
                    }
                })
                if(!foundItem){
                    throw new Error("Item not found")
                }
            }catch(e){
                res.writeHead(401);
                res.end(e.message)
            }
        })
    }
    if(req.method === 'DELETE' && pathname === "/items" ){
        req.on("data", (chunk)=>{
        })
        req.on('end', ()=>{
            try{
                if(!query.id) 
                    throw new Error("ID not exist!")
                let foundItem = false
                items = items.filter((item)=>{
                    if(item.id === +query.id)foundItem=true
                    return item.id !== +query.id
                })

                if(!foundItem)
                    throw new Error("Item not found")

                res.writeHead(201);
                res.end(JSON.stringify({'succsess':'Item was Deleted successfully!'}))

            }catch(e){
                res.writeHead(401);
                res.end(e.message)
            }
        })
    }
})

server.listen(3000, ()=>{
    console.log("Server is listening on port 3000");
});
