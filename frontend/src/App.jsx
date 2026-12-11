import Home from './pages/home/Home.jsx';
import Navbar from './components/layout/Navbar.jsx';
import { Route, Routes } from 'react-router-dom';
import AllEvents from './pages/events/AllEvents.jsx';
import Contacts from './pages/contact/Contacts.jsx';
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/allevents" element={<AllEvents />} />
        <Route path="/contact" element={<Contacts />} />
      </Routes>
    </>
  );
}

export default App;
