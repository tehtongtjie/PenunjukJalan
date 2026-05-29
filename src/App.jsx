import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DetailPoint from './DetailPoint';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Jika ada yang akses halaman utama tanpa ID, oper otomatis ke Poin 1 */}
        <Route path="/" element={<Navigate to="/point/1" replace />} />
        
        {/* Ini route dinamis untuk menampung point 1 sampai 5 */}
        <Route path="/point/:id" element={<DetailPoint />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;