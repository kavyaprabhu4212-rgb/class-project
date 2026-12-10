import React from 'react'
import Navbar from "./components/Navbar"
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import Login from './pages/Login'
import Counter from './components/Counter'
import UserInput from './components/UserInput'
import Dashboard from './pages/DashBoard'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import Home from './components/Home'
import Contacts from './components/Contacts'
import { Routes,Route } from 'react-router-dom'
import Crash from './pages/Crash'
import ErrorBoundary from './components/ErrorBoundary'
import Register from './pages/Register'
//import AIChatbot from './components/Aichatbot'



const App = () => {
 // let text="name"
  //let age=20
  /*function geed()
  {
    return "welcomee meggaa"
  }
  const userInput=
        '<img src=x onerror=alert("Hacked")>';
        */
        
  return (
      <>
      <Navbar/>
      

      <div className="flex">
        
        <Sidebar/>
        <ErrorBoundary>
        <Routes>
          <Route path="/" element={<DashBoard/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/student" element={<Students/>}/>
          <Route path="/setting" element={<Settings/>}/>

          <Route path="/home" element={<Home/>}/>
          <Route path="/contact" element={<Contacts/>}/>

          <Route path="/crash" element={<Crash/>}/>

          <Route path="/login" element={<Login/>}/>
           <Route path="/register" element={<Register/>}/>
           <Route path="/aiChatbot" element={<AIChatbot/>}/>






        
          </Routes>
          </ErrorBoundary>
        
        {/* <Counter/> */}
        
        
      </div>
      <Footer/>
    {/* <Login/> */}
      {/* <UserInput/> */}
      </>
  )
}
export default App 





   



/*<div>
      <h1 className="dfghjk">hii csbs</h1>
      <p>learning mern</p>
      <h3>welcome {text}</h3>
      <h3 style={{color:"red"}}>addition{10+20}</h3>
      <h1>{geed()}</h1>
      <h1>{(age>18)?("eligible to vote"):(not)}</h1>
      <h1>{userInput}</h1>
      <div className="text-red-500 flex flex-cols gap-1">
        <h1>gudhjs</h1>
        <h1>hduhd</h1>
        <h1>dgfhhf</h1>
        </div>
        */



    /*</div>
  )

}

export default App
*/