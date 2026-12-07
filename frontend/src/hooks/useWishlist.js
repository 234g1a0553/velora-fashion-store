import { useContext } from 'react'
import { WishlistContext } from '../context/wishlistContext'

export function useWishlist() {
  return useContext(WishlistContext)
}