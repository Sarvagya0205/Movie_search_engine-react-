import Home from './pages/home';
import Favourites from './pages/Favourites';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/Navbar';
import './css/App.css';
function App() {

  return (
    <div>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Favourites" element={<Favourites />} />
        </Routes>
      </main>
    </div>
  );
}


export default App
