import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Cartographie from './pages/Cartographie'
import DatavizOutils from './pages/DatavizOutils'
import DatavizActeurs from './pages/DatavizActeurs'
import DatavizCibles from './pages/DatavizCibles'
import DatavizFinanceurs from './pages/DatavizFinanceurs'

export default function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/"                       element={<Home />} />
        <Route path="/cartographie"           element={<Cartographie />} />
        <Route path="/dataviz-outils"         element={<DatavizOutils />} />
        <Route path="/dataviz-acteurs"        element={<DatavizActeurs />} />
        <Route path="/dataviz-cibles-valeurs" element={<DatavizCibles />} />
        <Route path="/dataviz-financeurs"     element={<DatavizFinanceurs />} />
      </Routes>
      <Footer />
    </>
  )
}
