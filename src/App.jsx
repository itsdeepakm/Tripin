

import './App.css'
import Travel from './travel'
import { Routes, Route } from "react-router-dom";
import Login from './components/login';
import Register from './components/register';

function App() {
  

  return (
    <>
    <Travel/>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

    </Routes>
    </>
  )
}

export default App
