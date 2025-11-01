import { useState } from 'react'

function CreateUrl({ token, setMessage, onUrlCreated, onLogout }) {
  const [url, setUrl] = useState('')
  const [shortCode, setShortCode] = useState('')

  const handleShorten = async (e) => {
    e.preventDefault()
    
    try {
      const response = await fetch('http://localhost:3000/api/url/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ url, code: shortCode || undefined })
      })
      
      const data = await response.json()
      
      if (response.ok) {
        setMessage('URL shortened successfully!')
        setUrl('')
        setShortCode('')
        onUrlCreated()
      } else {
        setMessage(data.message || 'Failed to shorten URL')
      }
    } catch (error) {
      setMessage('Error connecting to server')
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Create Short URL</h2>
        <button 
          onClick={onLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
      
      <form onSubmit={handleShorten}>
        <input
          type="url"
          placeholder="Enter your long URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full px-4 py-2 border rounded mb-3"
          required
        />
        <input
          type="text"
          placeholder="Custom short code (optional)"
          value={shortCode}
          onChange={(e) => setShortCode(e.target.value)}
          className="w-full px-4 py-2 border rounded mb-4"
        />
        <button 
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
        >
          Shorten URL
        </button>
      </form>
    </div>
  )
}

export default CreateUrl
