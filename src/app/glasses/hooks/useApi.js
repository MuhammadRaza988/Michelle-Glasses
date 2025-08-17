import { useState, useEffect } from 'react'

// Custom hook for API calls
export const useApi = (url, options = {}) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch(url, options)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const result = await response.json()
      setData(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const postData = async (body) => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
        ...options
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const result = await response.json()
      setData(result)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const putData = async (body) => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
        ...options
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const result = await response.json()
      setData(result)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const deleteData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch(url, {
        method: 'DELETE',
        ...options
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const result = await response.json()
      setData(result)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (options.method !== 'POST' && options.method !== 'PUT' && options.method !== 'DELETE') {
      fetchData()
    }
  }, [url])

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    post: postData,
    put: putData,
    delete: deleteData
  }
}

// Specific API hooks
export const useProducts = () => {
  return useApi('/api/products')
}

export const useCart = (userId) => {
  return useApi(userId ? `/api/cart?userId=${userId}` : null)
}

export const useOrders = (userId) => {
  return useApi(userId ? `/api/orders?userId=${userId}` : null)
}

export const useUser = (email) => {
  return useApi(email ? `/api/users?email=${email}` : null)
}

export const useAddresses = (userId) => {
  return useApi(userId ? `/api/addresses?userId=${userId}` : null)
} 