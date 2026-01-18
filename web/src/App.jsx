import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Frame } from '@shopify/polaris';
import Home from './pages/Home';


const App = () => {
  return (
    <BrowserRouter>
      <Frame>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Home />} />
        </Routes>
      </Frame>
    </BrowserRouter>
  );
};

export default App;
