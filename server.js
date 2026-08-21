const express = require("express")
const fs = require("fs")

const app = express()

app.use(express.json())
app.use(express.static("public"))

app.post("/order",(req,res)=>{

const newOrder = req.body

let orders = []

if(fs.existsSync("orders.json")){
orders = JSON.parse(fs.readFileSync("orders.json"))
}

orders.push(newOrder)

fs.writeFileSync("orders.json",JSON.stringify(orders,null,2))

res.json({message:"Order Received Successfully!"})

})

app.listen(3000,()=>{
console.log("Server running on http://localhost:3000")
})