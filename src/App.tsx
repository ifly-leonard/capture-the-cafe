import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { sileo, Toaster } from 'sileo';
import 'sileo/styles.css';
import MapPage from './pages/MapPage';
import MinimalMapPage from './pages/MinimalMapPage';

function App() {
  useEffect(() => {
    sileo.promise(
      new Promise((resolve) => setTimeout(() => resolve('Ready'), 1500)),
      {
        position: 'top-center',
        loading: { title: 'Loading…' },
        success: { title: 'Done' },
        error: { title: 'Failed' },
      }
    );
  }, []);

  return (
    <>
      <Toaster
        position="top-center"
        options={{
          fill: 'oklch(0.22 0.02 260)',
          styles: { title: 'sileo-dark-title', description: 'sileo-dark-desc' },
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MapPage />} />
          <Route path="/minimal-map" element={<MinimalMapPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
