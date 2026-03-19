import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home      from './pages/Home';
import MyQRCodes from './pages/MyQRCodes';
import Navbar    from './components/shared/Navbar';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"           element={<Home />}      />
        <Route path="/my-qrcodes" element={<MyQRCodes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;