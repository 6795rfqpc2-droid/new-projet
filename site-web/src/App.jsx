
import './App.css'
import Accueil from './pages/Accueil'
import Service from './pages/Service'
import Contact from './pages/Contact'
import Propos from './pages/Propos'
import Footer from './pages/Footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/accueil" element={<Accueil />} />
          <Route path="/service" element={<Service />} />
          <Route path="/contact" element={<Contact />} />
           <Route path="/propos" element={<Propos />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
