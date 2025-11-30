import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import WalletConnect from './WalletConnect'
import { authAPI } from '../utils/api'

const Navbar = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const steamUser = localStorage.getItem('steamUser')
    if (steamUser) {
      const userData = JSON.parse(steamUser)
      // Update avatar to Steam logo for rg___72727 if it's not already set
      if (userData.username === 'rg___72727' && (!userData.avatar || userData.avatar.includes('70.jpg'))) {
        userData.avatar = 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/512px-Steam_icon_logo.svg.png'
        localStorage.setItem('steamUser', JSON.stringify(userData))
      }
      setUser(userData)
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = async () => {
    await authAPI.logout()
    setUser(null)
    navigate('/login')
  }

      const navLinks = [
        { to: '/marketplace', label: 'Marketplace' },
        { to: '/inventory', label: 'Inventory' },
        { to: '/mint', label: 'Mint' },
        { to: '/explorer', label: 'Explorer' },
      ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-dark-bg/95 backdrop-blur-md border-b border-white/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-2xl font-bold text-white"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700 }}
            >
              CardaSkins
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={link.to}
                  className="relative px-4 py-2 rounded-lg font-medium text-gray-300 hover:text-white transition-colors group"
                >
                  <span className="relative z-10">{link.label}</span>
                  <motion.div
                    className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    layoutId="navbar-bg"
                  />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <WalletConnect />
            
            {user ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center space-x-3"
              >
                <div className="relative group">
                  <img
                    src={user.avatar || 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/512px-Steam_icon_logo.svg.png'}
                    alt={user.username}
                    className="w-10 h-10 rounded-full border-2 border-white/20 group-hover:border-unity-primary transition-all cursor-pointer bg-white/10 object-cover"
                    onError={(e) => {
                      console.error('Avatar image failed to load:', user.avatar);
                      e.target.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/512px-Steam_icon_logo.svg.png';
                    }}
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-dark-bg"></div>
                </div>
                <span className="text-white font-medium hidden md:block">{user.username}</span>
                <button
                  onClick={handleLogout}
                  className="text-gray-400 hover:text-white transition-colors font-medium px-3 py-1 rounded-lg hover:bg-white/5"
                >
                  Logout
                </button>
              </motion.div>
            ) : (
              <Link
                to="/login"
                className="btn-unity text-sm px-6 py-2"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-white p-2"
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                className="text-2xl"
              >
                ☰
              </motion.div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden bg-dark-bg/95 backdrop-blur-md rounded-lg mt-2 mb-4"
            >
              <div className="py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

export default Navbar