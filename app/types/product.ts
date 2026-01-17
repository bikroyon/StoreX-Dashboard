export interface Product {
  id: number
  name: string
  slug: string
  description?: string
  price: number
  sale_price?: number
  image: string
  images?: string[]       // for gallery/multiple images
  rating?: number         // e.g., 4.5
  reviews?: number        // number of reviews
  stock?: number          // quantity in stock
  category_id?: number    // optional, for category filtering
  tags?: string[]         // optional tags
  created_at?: string     // ISO string
  updated_at?: string     // ISO string
}
