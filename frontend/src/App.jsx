import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Landing from './pages/Landing';
import Detector from './pages/Detector';
import About from './pages/About';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0d1520',
            color: '#e2eaf4',
            border: '1px solid rgba(255,255,255,0.06)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 12,
          },
        }}
      />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/detector" element={<Detector />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
