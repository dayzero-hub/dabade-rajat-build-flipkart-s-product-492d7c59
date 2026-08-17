import { useSearchParams } from 'react-router-dom'
import { FILTER_OPTIONS } from '../data/mockApi'

/**
 * FilterSidebar — read and write filters via URL search params.
 *
 * Params to support:
 *   brand       — multi-value: ?brand=Nike&brand=Adidas
 *   category    — multi-value
 *   min_price   — number
 *   max_price   — number
 *   rating      — minimum rating: 3, 4
 *   discount    — minimum discount: 10, 20, 40
 *   sort        — price_asc | price_desc | rating | newest
 */
export default function FilterSidebar() {
  const [searchParams, setSearchParams] = useSearchParams()

  // TODO: Read active filter values from searchParams
  // const selectedBrands = searchParams.getAll('brand')
  // const selectedCategories = searchParams.getAll('category')
  // ...

  // TODO: Implement toggleBrand(brand: string)
  //   - If brand is already selected: remove it from the params
  //   - If not: append it
  //   - Use setSearchParams with the updated URLSearchParams object

  // TODO: Implement toggleCategory(category: string) — same pattern as toggleBrand

  // TODO: Implement setRating(min: number) — sets ?rating=N, clears it if already set

  // TODO: Implement setDiscount(min: number) — sets ?discount=N

  // TODO: Implement clearAll() — setSearchParams({})

  return (
    <aside style={{ width: 240, flexShrink: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700 }}>FILTERS</h3>
        {/* TODO: Show "Clear All" button only when any filter is active */}
        <button onClick={() => setSearchParams({})}>Clear All</button>
      </div>

      {/* Brand filter */}
      <section style={{ marginBottom: 20 }}>
        <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Brand</h4>
        {FILTER_OPTIONS.brands.map(brand => (
          <label key={brand} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6, cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox"
              // TODO: checked={selectedBrands.includes(brand)}
              // TODO: onChange={() => toggleBrand(brand)}
            />
            {brand}
          </label>
        ))}
      </section>

      {/* Rating filter */}
      <section style={{ marginBottom: 20 }}>
        <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Customer Rating</h4>
        {[4, 3].map(r => (
          <label key={r} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6, cursor: 'pointer', fontSize: 13 }}>
            <input
              type="radio"
              name="rating"
              // TODO: checked={Number(searchParams.get('rating')) === r}
              // TODO: onChange={() => setRating(r)}
            />
            {r}★ & above
          </label>
        ))}
      </section>

      {/* Discount filter */}
      <section style={{ marginBottom: 20 }}>
        <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Discount</h4>
        {[40, 20, 10].map(d => (
          <label key={d} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6, cursor: 'pointer', fontSize: 13 }}>
            <input
              type="radio"
              name="discount"
              // TODO: checked={Number(searchParams.get('discount')) === d}
              // TODO: onChange={() => setDiscount(d)}
            />
            {d}% or more
          </label>
        ))}
      </section>
    </aside>
  )
}
