import { createContext, useState, useContext, useEffect } from 'react'
import { toast } from 'react-toastify'
import api from '../services/api'
import { useAuth } from './AuthContext'

const WishlistContext = createContext()

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated } = useAuth()
  const [wishlistItems, setWishlistItems] = useState([])
  const [loading, setLoading] = useState(false)

  // Fetch wishlist from backend when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist()
    } else {
      // Fallback to localStorage for non-authenticated users
      const savedWishlist = localStorage.getItem('wishlistItems')
      if (savedWishlist) {
        setWishlistItems(JSON.parse(savedWishlist))
      }
    }
  }, [isAuthenticated])

  const fetchWishlist = async () => {
    try {
      setLoading(true)
      const response = await api.get('/users/wishlist')
      const wishlistData = response.data?.data || response.data || []
      setWishlistItems(Array.isArray(wishlistData) ? wishlistData : [])
    } catch (error) {
      console.error('Error fetching wishlist:', error)
      // Fallback to localStorage on error
      const savedWishlist = localStorage.getItem('wishlistItems')
      if (savedWishlist) {
        setWishlistItems(JSON.parse(savedWishlist))
      }
    } finally {
      setLoading(false)
    }
  }

  // Sync to localStorage as backup
  useEffect(() => {
    if (!isAuthenticated && wishlistItems.length > 0) {
      localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems))
    }
  }, [wishlistItems, isAuthenticated])

  const addToWishlist = async (product) => {
    const productId = product._id || product.id
    
    // Check if already in wishlist
    if (isInWishlist(productId)) {
      toast.info('Item already in wishlist')
      return
    }

    if (isAuthenticated) {
      try {
        await api.post('/users/wishlist', { productId })
        await fetchWishlist() // Refresh from backend
        toast.success('Item added to wishlist')
      } catch (error) {
        console.error('Error adding to wishlist:', error)
        toast.error('Failed to add to wishlist')
      }
    } else {
      // Fallback to localStorage
      setWishlistItems((prevItems) => {
        toast.success('Item added to wishlist')
        return [...prevItems, product]
      })
    }
  }

  const removeFromWishlist = async (productId) => {
    if (isAuthenticated) {
      try {
        await api.delete(`/users/wishlist/${productId}`)
        await fetchWishlist() // Refresh from backend
        toast.success('Item removed from wishlist')
      } catch (error) {
        console.error('Error removing from wishlist:', error)
        toast.error('Failed to remove from wishlist')
      }
    } else {
      // Fallback to localStorage
      setWishlistItems((prevItems) => {
        const updatedItems = prevItems.filter((item) => (item._id || item.id) !== productId)
        toast.success('Item removed from wishlist')
        return updatedItems
      })
    }
  }

  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => (item._id || item.id) === productId)
  }

  const clearWishlist = async () => {
    if (isAuthenticated) {
      try {
        // Remove all items from backend
        for (const item of wishlistItems) {
          const productId = item._id || item.id
          await api.delete(`/users/wishlist/${productId}`)
        }
        await fetchWishlist()
        toast.success('Wishlist cleared')
      } catch (error) {
        console.error('Error clearing wishlist:', error)
        toast.error('Failed to clear wishlist')
      }
    } else {
      setWishlistItems([])
      localStorage.removeItem('wishlistItems')
      toast.success('Wishlist cleared')
    }
  }

  const getWishlistCount = () => {
    return wishlistItems.length
  }

  const value = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist,
    getWishlistCount,
    loading
  }

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

