export interface Product {
  id: string
  name: string
  slug: string
  price: number
  description: string
  shortDescription: string
  image: string
  category: Category
  inStock: boolean
  pages: number
  format: string
}

export type Category =
  | 'Business & Entrepreneurship'
  | 'Finance & Investing'
  | 'Technology & Programming'
  | 'Personal Development'
  | 'Marketing & Sales'
  | 'Health & Productivity'

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartContextType {
  items: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  cartTotal: number
  cartCount: number
  clearCart: () => void
}

export type Currency = 'USD' | 'NGN'

export interface CurrencyContextType {
  currency: Currency
  setCurrency: (currency: Currency) => void
  formatPrice: (usdPrice: number) => string
  convertPrice: (usdPrice: number) => number
}

export interface OrderDetails {
  orderNumber: string
  customerName: string
  customerEmail: string
  items: CartItem[]
  total: number
}
