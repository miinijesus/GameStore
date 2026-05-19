import {BrowserRouter, Routes, Route} from "react-router-dom"

import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Login from "./pages/Login/Login"
import Contact from "./pages/Contact/Contact"
import Games from "./pages/Games/Games"

import Register from "./pages/Register/Register"

import './App.css'
import GameDetails from "./components/GameDetails/GamesDetails"
import Community from "./pages/Community/Community"


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>} />
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/games" element={<Games/>}/>
        <Route path="/games/:id" element={<GameDetails/>}/>
        <Route path="/community/:id" element={<Community/>} />
      </Routes>
    </>
    
  )
}

export default App
