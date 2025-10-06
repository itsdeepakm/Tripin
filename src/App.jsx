

import './App.css'
import Travel from './travel'
import { Routes, Route } from "react-router-dom";
import Login from './components/login';

function App() {
  

  return (
    <>
    <Travel/>
    <Routes>
      <Route path="/login" element={<Login />} />
    </Routes>
    </>
  )
}

export default App
