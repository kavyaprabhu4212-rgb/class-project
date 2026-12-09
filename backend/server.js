import dns from "node:dns";
dns.setServers(["8.8.8.8","8.8.4.4"]);
import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";
import { createServer } from "node:http";
import { Server } from "socket.io";
const PORT=process.env.PORT||5000;
import socketAuth from "./middleware/socketAuth.js";
//create http server
const server=createServer(app);
//attach socket.IO to the http server
const io=new Server(server,{
    cors:{
        origin:process.env.CLIENT_URL,
        credentials:true
    }
});
io.use(socketAuth);
io.on("connection",(socket)=>{
    console.log("User connected:",socket.id);
    
    //when frontend disconnects
    socket.on("disconnect",()=>
    {
        console.log("User disconnected");
    });
});
async function startServer()
{
    await connectDB();
    server.listen(PORT,"0.0.0.0",()=>
    {
        console.log(`Server running on port ${PORT}`);
    });
}
startServer();