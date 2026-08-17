export interface Product {
  id: string; title: string; brand: string; price: number; mrp: number
  rating: number; ratingCount: number; discount: number; category: string
  image: string; isNew: boolean
}

export interface FilterOptions {
  brands: string[]; categories: string[]
  priceRange: { min: number; max: number }
}

const BRANDS = ['Nike','Adidas','Puma','Reebok','New Balance','Under Armour','Skechers','Fila']
const CATEGORIES = ['Running','Training','Casual','Basketball','Football','Walking']

function rand(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min }

export function generateProducts(count = 500): Product[] {
  return Array.from({ length: count }, (_, i) => {
    const mrp = rand(999, 9999)
    const discount = rand(5, 60)
    const price = Math.round(mrp * (1 - discount / 100))
    const brand = BRANDS[i % BRANDS.length]
    const category = CATEGORIES[i % CATEGORIES.length]
    return {
      id: `p${i + 1}`, title: `${brand} ${category} Pro ${i + 1}`, brand, price, mrp,
      rating: Math.round((3 + Math.random() * 2) * 10) / 10,
      ratingCount: rand(50, 12000), discount, category,
      image: `https://picsum.photos/seed/${i + 1}/200/200`, isNew: i < 20,
    }
  })
}

export const PRODUCTS = generateProducts(500)

export const FILTER_OPTIONS: FilterOptions = {
  brands: BRANDS, categories: CATEGORIES,
  priceRange: { min: 499, max: 9999 },
}

export function getProducts(params: {
  brands?: string[]; categories?: string[]; minPrice?: number; maxPrice?: number
  minRating?: number; minDiscount?: number; sort?: string
}): Product[] {
  let items = [...PRODUCTS]
  if (params.brands?.length)      items = items.filter(p => params.brands!.includes(p.brand))
  if (params.categories?.length)  items = items.filter(p => params.categories!.includes(p.category))
  if (params.minPrice)            items = items.filter(p => p.price >= params.minPrice!)
  if (params.maxPrice)            items = items.filter(p => p.price <= params.maxPrice!)
  if (params.minRating)           items = items.filter(p => p.rating >= params.minRating!)
  if (params.minDiscount)         items = items.filter(p => p.discount >= params.minDiscount!)
  if (params.sort === 'price_asc')  items.sort((a, b) => a.price - b.price)
  if (params.sort === 'price_desc') items.sort((a, b) => b.price - a.price)
  if (params.sort === 'rating')     items.sort((a, b) => b.rating - a.rating)
  return items
}
