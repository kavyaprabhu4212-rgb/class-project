import  StudentCard from "../components/StudentCard"
import { Button } from "@base-ui/react"
import StudentDetails from "@/components/StudentDetails"
import StudentForm from "@/components/StudentForm"
import { useEffect,useState} from "react"
import React from 'react'
import socket from "@/services/socket"
 function Dashboard(){
  useEffect(()=>{
    //connect to backend
    socket.on("connect",()=>{
      console.log("Connected to server:",socket.id);
    });
    //check connection error
    socket.on("connect_error",(error)=>{
      console.log("Connection error:",error.message);
    });
  
  //cleanup when component closes
  return ()=>{
    socket.off("connect");
    socket.off("connect_error");
  }
},[]);

  return(
    <div>
      <h1>Student Dashboard</h1>
      <p>Welcome to Student Management System!</p>
      <p>Check the browser console for Socket.IO connect</p>
    </div>
  )
}
export default Dashboard;



































  //    const[students,setStudents]=useState([]);

//    useEffect(()=>
//   {
//    document.title="Student count"+students.length
//   },[students])

//   const addStudent=(student)=>
//   {
//     setStudents([...students,student])
//   }

//   return (
// /*<div className="flex-1 bg-gray-100 p-6">
//       <h2 className="mb-5 text-2xl font-bold">
//         Dashboard
//       </h2>
//       <div className="grid grid-cols-3">
//         <StudentCard
//        Name="harshi"
//        roll="69"
//       />
//       <StudentCard
//        Name="pooja"
//        roll="121"
//       />

//       <StudentCard
//        Name="megaa"
//        roll="23"
//       />
//       </div>
//       </div>
//       */
//      <>
//      <h1>DashBoard</h1>
//      <p>Students count:{students.length}</p>
//      <StudentForm addOn={addStudent}/>
//      <>
//      {students.map((s,index)=>(
//       <StudentDetails key={index} {...s}/>
//      )

//   )}
//      </>
//      </>
  