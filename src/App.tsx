import "./index.css";
import { HashRouter as Router, Routes, Route } from "react-router-dom";

// index
import Home from "./pages/Home";
import Header from "./views/Header";
import Footer from "./views/Footer";

// pages

// components

function App() {
  return (
    <div className="">
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
