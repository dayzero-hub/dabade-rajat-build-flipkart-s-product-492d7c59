import { useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useVirtualizer } from '@tanstack/react-virtual'
import { getProducts } from '../data/mockApi'

const SORT_OPTIONS = [
  { value: '', label: 'Relevance' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Rating' },
]

const COLUMNS = 4

export default function ProductGrid() {
  const [searchParams, setSearchParams] = useSearchParams()

  // Read filter state from URL
  const brands      = searchParams.getAll('brand')
  const categories  = searchParams.getAll('category')
  const minPrice    = Number(searchParams.get('min_price')) || undefined
  const maxPrice    = Number(searchParams.get('max_price')) || undefined
  const minRating   = Number(searchParams.get('rating'))   || undefined
  const minDiscount = Number(searchParams.get('discount')) || undefined
  const sort        = searchParams.get('sort') ?? ''

  const products = getProducts({ brands, categories, minPrice, maxPrice, minRating, minDiscount, sort })

  // Group products into rows of COLUMNS each for the virtualizer
  const rows = []
  for (let i = 0; i < products.length; i += COLUMNS) {
    rows.push(products.slice(i, i + COLUMNS))
  }

  const parentRef = useRef<HTMLDivElement>(null)

  // TODO: Set up useVirtualizer from @tanstack/react-virtual
  // count: rows.length
  // getScrollElement: () => parentRef.current
  // estimateSize: () => 300   (estimated row height in px)
  // overscan: 3
  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 300,
    overscan: 3,
  })

  const setSort = (val: string) => {
    const next = new URLSearchParams(searchParams)
    if (val) next.set('sort', val)
    else next.delete('sort')
    setSearchParams(next)
  }

  return (
    <div style={{ flex: 1 }}>
      {/* Sort bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16, fontSize: 13 }}>
        <span style={{ color: '#666' }}>{products.length.toLocaleString()} results</span>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Sort by:</span>
          {SORT_OPTIONS.map(o => (
            <button
              key={o.value}
              onClick={() => setSort(o.value)}
              style={{ border: '1px solid', borderColor: sort === o.value ? '#2874f0' : '#ccc',
                color: sort === o.value ? '#2874f0' : '#333',
                padding: '4px 12px', borderRadius: 4, cursor: 'pointer', background: '#fff', fontSize: 13 }}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* Virtual scroll container */}
      {/* TODO: Replace this plain map with the virtualizer render pattern:
           - The outer div gets ref={parentRef} and style={{ height: '80vh', overflowY: 'auto' }}
           - The inner div gets style={{ height: virtualizer.getTotalSize() + 'px', position: 'relative' }}
           - Map over virtualizer.getVirtualItems() instead of rows
           - Each item gets position: absolute, top: item.start */}
      <div ref={parentRef} style={{ height: '80vh', overflow: 'auto' }}>
        <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
          {virtualizer.getVirtualItems().map(item => (
            <div key={item.key} style={{ position: 'absolute', top: item.start, width: '100%', display: 'flex', gap: 12 }}>
              {rows[item.index].map(product => (
                <div key={product.id} style={{ flex: 1, background: '#fff', borderRadius: 4, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.1)' }}>
                  <img src={product.image} alt={product.title} style={{ width: '100%', display: 'block' }} />
                  <div style={{ padding: 12 }}>
                    <div style={{ fontSize: 12, color: '#878787', marginBottom: 4 }}>{product.brand}</div>
                    <div style={{ fontSize: 14, marginBottom: 8, lineClamp: 2 }}>{product.title}</div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span style={{ fontWeight: 700 }}>₹{product.price.toLocaleString()}</span>
                      <span style={{ fontSize: 12, color: '#878787', textDecoration: 'line-through' }}>₹{product.mrp.toLocaleString()}</span>
                      <span style={{ fontSize: 12, color: '#388e3c', fontWeight: 600 }}>{product.discount}% off</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
