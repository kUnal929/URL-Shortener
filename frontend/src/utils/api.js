const API_BASE = 'http://localhost:3000'

export const loginUser = async (email, password) => {
  const response = await fetch(`${API_BASE}/api/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  
  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.message || data.error?.email?._errors?.[0] || 'Login failed')
  }
  
  return data
}

export const signupUser = async (firstname, lastname, email, password) => {
  const response = await fetch(`${API_BASE}/api/users/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ firstname, lastname, email, password })
  })
  
  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.message || data.error?.email?._errors?.[0] || 'Signup failed')
  }
  
  return data
}

export const fetchUrls = async (token) => {
  try {
    const response = await fetch(`${API_BASE}/api/url/user/`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    
    if (response.ok) {
      const data = await response.json()
      // Backend returns { urls: [...] }
      return data.urls || []
    }
    return []
  } catch (error) {
    console.error('Fetch URLs error:', error)
    return []
  }
}

export const deleteUrl = async (id, token) => {
  const response = await fetch(`${API_BASE}/api/url/delete/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  })
  
  if (!response.ok) {
    throw new Error('Failed to delete URL')
  }
  return true
}
