import { io } from "socket.io-client";

const socket=io(import.meta.env.VITE_SOCKET_URL,{
    withCredentials:true
});
//connect to backend
    socket.on("connect",()=>{
      console.log("Connected to server:",socket.id);
    });
    //check connection error
    socket.on("connect_error",(error)=>{
      console.log("Connection error:",error.message);
    });
  
export default socket;