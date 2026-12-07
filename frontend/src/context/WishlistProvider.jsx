import { useState } from 'react'
import { WishlistContext } from './wishlistContext'

function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState([])

  const isInWishlist = (id) => {
    return wishlistItems.some((item) => item.id === id)
  }

  const addToWishlist = (product) => {
    setWishlistItems((prev) => {
      if (prev.some((item) => item.id === product.id)) return prev
      return [...prev, product]
    })
  }

  const removeFromWishlist = (id) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        isInWishlist,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export default WishlistProvider