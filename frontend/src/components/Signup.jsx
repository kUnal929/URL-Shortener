import { useState } from 'react'
import { signupUser } from '../utils/api'

function Signup({ setToken, setMessage, onAuthSuccess, onSwitchToLogin }) {
  const [firstname, setFirstname] = useState('')
  const [lastname, setLastname] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSignup = async (e) => {
    e.preventDefault()
    
    try {
      const data = await signupUser(firstname, lastname, email, password)
      
      localStorage.setItem('token', data.token)
      setToken(data.token)
      setMessage('Signup successful!')
      setFirstname('')
      setLastname('')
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
      <h2 className="text-2xl font-semibold mb-4">Sign Up</h2>
      
      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="First Name"
          value={firstname}
          onChange={(e) => setFirstname(e.target.value)}
          className="w-full px-4 py-2 border rounded mb-3"
          required
        />
        <input
          type="text"
          placeholder="Last Name (optional)"
          value={lastname}
          onChange={(e) => setLastname(e.target.value)}
          className="w-full px-4 py-2 border rounded mb-3"
        />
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
          Sign Up
        </button>
      </form>
      
      <p className="text-center mt-4">
        Already have an account?{' '}
        <button 
          onClick={onSwitchToLogin}
          className="text-blue-500 hover:underline"
        >
          Login
        </button>
      </p>
    </div>
  )
}

export default Signup
