import { useState } from 'react'
import { loginUser } from '../utils/api'

function Login({ setToken, setMessage, onAuthSuccess, onSwitchToSignup }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    
    try {
      const data = await loginUser(email, password)
      
      localStorage.setItem('token', data.token)
      setToken(data.token)
      setMessage('Login successful!')
      setEmail('')
      setPassword('')
      
      // Call the callback to load URLs
      if (onAuthSuccess) {
        onAuthSuccess(data.token)
      }
    } catch (error) {
      setMessage(error.message || 'Error connecting to server')
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 border rounded mb-3"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 border rounded mb-4"
          required
        />
        <button 
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Login
        </button>
      </form>
      
      <p className="text-center mt-4">
        Don't have an account?{' '}
        <button 
          onClick={onSwitchToSignup}
          className="text-blue-500 hover:underline"
        >
          Sign Up
        </button>
      </p>
    </div>
  )
}

export default Login
