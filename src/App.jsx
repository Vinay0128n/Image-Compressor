import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ImageCompressor from './pages/ImageCompressor';
import PDFCompressor from './pages/PDFCompressor';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/image-compressor" element={<ImageCompressor />} />
          <Route path="/pdf-compressor" element={<PDFCompressor />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
