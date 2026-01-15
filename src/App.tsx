import "./index.css";
import { HashRouter as Router, Routes, Route } from "react-router-dom";

// index
import Home from "./pages/Home";
import Header from "./views/Header";

// pages

// components

function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
