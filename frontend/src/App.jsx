import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'
import Inventory from './pages/Inventory'
import Mint from './pages/Mint'
import Marketplace from './pages/Marketplace'
import Listing from './pages/Listing'
import Auction from './pages/Auction'
import MemeMode from './pages/MemeMode'
import BlockchainExplorer from './pages/BlockchainExplorer'
function App() {

  return (
    <Router>
      <div className="min-h-screen flex flex-col relative bg-dark-bg overflow-hidden">
        <Navbar />
        <main className="flex-grow relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/mint" element={<Mint />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/listing/:id" element={<Listing />} />
            <Route path="/auction" element={<Auction />} />
            <Route path="/meme-mode" element={<MemeMode />} />
            <Route path="/explorer" element={<BlockchainExplorer />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App