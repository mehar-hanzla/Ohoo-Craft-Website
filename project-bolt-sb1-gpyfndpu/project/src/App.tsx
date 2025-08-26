import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Homepage from './pages/Homepage';
import Products from './pages/Products';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import FloatingInstagram from './components/FloatingInstagram';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-[#f5f5dc] to-[#faf8f4]">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <FloatingInstagram />
      </div>
    </Router>
  );
}

export default App;