import { useState, useEffect } from 'react'

export const useLensConfig = () => {
  const [lensTypes, setLensTypes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchLensTypes = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/lens-types')
      if (!response.ok) {
        throw new Error('Failed to fetch lens types')
      }
      const data = await response.json()
      setLensTypes(data)
      setError(null) // Clear any previous errors
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLensTypes()
    
    // Set up automatic refresh every 5 seconds to catch real-time changes from admin panel
    const interval = setInterval(fetchLensTypes, 900000000)
    
    return () => clearInterval(interval)
  }, [])

  const calculatePrice = (lensTypeId, prescriptionData) => {
    const lensType = lensTypes.find(lt => lt.id === lensTypeId)
    if (!lensType || !lensType.pricingRules) return 0

    let totalPrice = 0

    // Calculate price based on prescription parameters
    lensType.pricingRules.forEach(rule => {
      const value = prescriptionData[rule.parameterType.toLowerCase()]
      if (value !== undefined && value !== null && value !== '') {
        const numValue = Math.abs(parseFloat(value) || 0)
        if (numValue >= rule.minValue && numValue <= rule.maxValue) {
          totalPrice += parseFloat(rule.price)
        }
      }
    })

    return totalPrice
  }

  const getLensTypeById = (id) => {
    return lensTypes.find(lt => lt.id === id)
  }

  const getLensSubtypes = (lensTypeId) => {
    const lensType = getLensTypeById(lensTypeId)
    return lensType?.lensSubtypes || []
  }

  const getPricingRules = (lensTypeId) => {
    const lensType = getLensTypeById(lensTypeId)
    return lensType?.pricingRules || []
  }

  return {
    lensTypes,
    loading,
    error,
    calculatePrice,
    getLensTypeById,
    getLensSubtypes,
    getPricingRules,
    refetch: fetchLensTypes
  }
}
