import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ViewProfile from './pages/ViewProfile';
import EditProfile from './pages/AddProfile';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          <Route path="/ViewProfile" element={<ViewProfile />} />
          <Route path="/" element={<EditProfile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
