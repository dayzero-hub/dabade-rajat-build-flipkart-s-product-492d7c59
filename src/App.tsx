import FilterSidebar from './components/FilterSidebar'
import ProductGrid from './components/ProductGrid'

export default function App() {
  return (
    <div style={{ display: 'flex', maxWidth: 1400, margin: '0 auto', padding: 16, gap: 16 }}>
      <FilterSidebar />
      <ProductGrid />
    </div>
  )
}
