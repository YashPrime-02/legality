export default function Filters({
  categories = [],
  brands = [],

  selectedCategory,
  setSelectedCategory,

  selectedBrands,
  setSelectedBrands,

  minPriceInput,
  setMinPriceInput,

  maxPriceInput,
  setMaxPriceInput,

  applyPriceFilter,
}) {
  function handleBrandChange(brand) {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter((item) => item !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  }

  return (
    <aside className="sidebar">
      <h2>Filters</h2>

      {/* Categories */}

      <div className="filter-group">
        <h3>Categories</h3>

        <div className="filter-list">
          {categories.map((category) => (
            <label key={category.slug} className="checkbox-item">
              <input
                type="checkbox"
                checked={selectedCategory === category.slug}
                onChange={() =>
                  setSelectedCategory(
                    selectedCategory === category.slug ? "" : category.slug,
                  )
                }
              />

              <span>{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}

      <div className="filter-group">
        <h3>Price Range</h3>

        <div className="price-inputs">
          <input
            type="number"
            placeholder="Minimum"
            value={minPriceInput}
            onChange={(e) => setMinPriceInput(e.target.value)}
          />

          <input
            type="number"
            placeholder="Maximum"
            value={maxPriceInput}
            onChange={(e) => setMaxPriceInput(e.target.value)}
          />
        </div>

        <button type="button" className="apply-btn" onClick={applyPriceFilter}>
          Apply
        </button>
      </div>

      {/* Brands */}

      <div className="filter-group">
        <h3>Brands</h3>

        <div className="filter-list">
          {brands.length > 0 ? (
            brands.map((brand) => (
              <label key={brand} className="checkbox-item">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => handleBrandChange(brand)}
                />

                <span>{brand}</span>
              </label>
            ))
          ) : (
            <p className="coming-soon">No brands available</p>
          )}
        </div>
      </div>
    </aside>
  );
}
