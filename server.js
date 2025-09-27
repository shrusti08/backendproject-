
const express = require("express");
let server = express();

server.get("/",(req,res)=>{
    res.json("Hello world");
});
server.get("/health",(req,res)=>{
    res.json("OK...Server is up and running");
});
server.get("/page",(request,response)=>{
    response.sendFile("page.html",{root:__dirname});
});
server.get("/laptop",(request,response)=>{
    response.sendFile("./laptop.html",{root:__dirname});
});


server.get("/computer",(request,response)=>{
    response.sendFile("./computer.html",{root:__dirname});
});
server.get("/airpods",(request,response)=>{
    response.sendFile("./airpods.html",{root:__dirname});
});
server.get("/phone",(request,response)=>{
    response.sendFile("./phone.html",{root:__dirname});
});
server.listen(5500,()=>{
   console.log("Server is running on port 5500");
});