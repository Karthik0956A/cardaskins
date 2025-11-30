import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { authAPI } from '../utils/api'

const Login = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSteamLogin = async () => {
    setLoading(true)
    setError('')
    
    try {
      // Use relative URL in production, absolute in development
      const mockSteamUrl = import.meta.env.VITE_MOCK_STEAM_URL || (import.meta.env.PROD ? '/api/mock-steam' : 'http://localhost:3002')
      
      // Check if mock Steam service is accessible (with timeout and CORS handling)
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 3000) // 3 second timeout
        
        const healthCheckUrl = import.meta.env.PROD ? '/api/mock-steam/steam/auth' : `${mockSteamUrl}/steam/auth`
        const healthCheck = await fetch(healthCheckUrl, { 
          method: 'GET',
          signal: controller.signal,
          mode: 'cors',
          credentials: 'omit'
        })
        
        clearTimeout(timeoutId)
        
        if (!healthCheck.ok) {
          throw new Error(`HTTP ${healthCheck.status}: Mock Steam service not responding`)
        }
      } catch (healthErr) {
        // Don't block if health check fails - try to open the popup anyway
        // The popup will show its own error if the service is truly down
        console.warn('Steam service health check failed, but continuing:', healthErr)
        // Don't return - let the user try to open the popup
      }
      
      // Use relative URL in production for login page
      const loginUrl = import.meta.env.PROD ? '/api/mock-steam/login' : `${mockSteamUrl}/login`
      const loginWindow = window.open(
        loginUrl,
        'Steam Login',
        'width=500,height=600'
      )
      
      if (!loginWindow) {
        setError('Popup blocked. Please allow popups for this site and try again.')
        setLoading(false)
        return
      }

      // Listen for login success message
      const handleMessage = async (event) => {
        // Security: Accept messages from same origin (production) or mock Steam URL (development)
        const mockSteamOrigin = import.meta.env.PROD 
          ? window.location.origin 
          : mockSteamUrl.split('/').slice(0, 3).join('/')
        if (event.origin !== mockSteamOrigin && event.origin !== window.location.origin) {
          console.warn('Ignoring message from unauthorized origin:', event.origin, 'Expected:', mockSteamOrigin)
          return
        }
        
        if (event.data && event.data.type === 'STEAM_LOGIN_SUCCESS') {
          const user = event.data.user
          
          if (!user || !user.username || !user.steamId) {
            setError('Invalid login response. Missing user data.')
            setLoading(false)
            window.removeEventListener('message', handleMessage)
            loginWindow?.close()
            return
          }
          
          // Ensure Steam logo avatar is always set for rg___72727
          if (user.username === 'rg___72727') {
            user.avatar = 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/512px-Steam_icon_logo.svg.png'
          }
          localStorage.setItem('steamUser', JSON.stringify(user))
          
          // Register/login with backend - pass full user data from authenticated Steam login
          try {
            const response = await authAPI.login({
              username: user.username,
              steamId: user.steamId,
              avatar: user.avatar,
              nickname: user.nickname || user.username
            })
            if (response.data && response.data.success) {
              if (response.data.token) {
                localStorage.setItem('token', response.data.token)
              }
              if (response.data.userId) {
                localStorage.setItem('userId', response.data.userId)
              }
              navigate('/inventory')
            } else {
              setError(response.data?.message || 'Login failed')
              setLoading(false)
            }
          } catch (err) {
            const errorMessage = err.response?.data?.message || err.message || 'Backend login failed'
            setError(errorMessage)
            console.error('Backend login error:', err)
            setLoading(false)
          }
          
          window.removeEventListener('message', handleMessage)
          if (loginWindow && !loginWindow.closed) {
            loginWindow.close()
          }
        }
      }
      
      // Cleanup listener if window is closed manually
      const checkClosed = setInterval(() => {
        if (loginWindow.closed) {
          window.removeEventListener('message', handleMessage)
          clearInterval(checkClosed)
          setLoading(false)
        }
      }, 500)

      window.addEventListener('message', handleMessage)
    } catch (err) {
      setError('Failed to open Steam login window')
      setLoading(false)
      console.error(err)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-200px)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card max-w-md w-full"
      >
        <h2 className="text-3xl font-bold text-gold mb-6 text-center">
          Sign In to CardaSkins
        </h2>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <button
            onClick={handleSteamLogin}
            disabled={loading}
            className="w-full btn-steam"
          >
            {loading ? 'Connecting...' : 'Sign in through Steam'}
          </button>
        </div>

        <p className="text-grey-light text-sm text-center mt-6">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </motion.div>
    </div>
  )
}

export default Login
