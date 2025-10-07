

import './App.css'
import Travel from './travel'
import { Routes, Route } from "react-router-dom";
import Login from './components/login';
import Register from './components/register';
import Home from './components/home';
function App() {
  

  return (
    <>
    <Travel/>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
    </Routes>
    </>
  )
}

export default App
