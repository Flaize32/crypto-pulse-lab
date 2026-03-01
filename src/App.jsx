import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Analysis from './pages/Analysis';

function App() {
  return (
    <Router>
      {/* This creates your Navigation Bar */}
      <nav className="p-5 bg-indigo-900 text-white flex justify-between shadow-lg sticky top-0 z-50">
        <h1 className="text-xl font-bold tracking-widest text-cyan-400">CRYPTO-PULSE</h1>
        <div className="flex gap-6 font-medium">
          <Link to="/" className="hover:text-cyan-400 transition-colors">Market</Link>
          <Link to="/analysis" className="hover:text-cyan-400 transition-colors">Analysis</Link>
        </div>
      </nav>

      {/* This decides which page to show based on the URL */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analysis" element={<Analysis />} />
      </Routes>
    </Router>
  );
}

export default App;