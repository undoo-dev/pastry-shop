import './App.css'
import { HashRouter as Router, Routes, Route } from "react-router-dom"

// index
import Home from './pages/Home'

// pages

// components

function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
