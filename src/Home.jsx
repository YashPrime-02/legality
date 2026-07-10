import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts, getCategories, getProductsByCategory } from "./api";
import Pagination from "./Pagination";
import ProductCard from "./ProductCard";
import Filters from "./Filters";
import Navbar from "./Navbar";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "",
  );

  const [selectedBrands, setSelectedBrands] = useState(
    searchParams.get("brands") ? searchParams.get("brands").split(",") : [],
  );

  const [search, setSearch] = useState(searchParams.get("search") || "");

  const [minPrice, setMinPrice] = useState(searchParams.get("min") || "");

  const [maxPrice, setMaxPrice] = useState(searchParams.get("max") || "");

  const [minPriceInput, setMinPriceInput] = useState(
    searchParams.get("min") || "",
  );

  const [maxPriceInput, setMaxPriceInput] = useState(
    searchParams.get("max") || "",
  );

  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(
    Number(searchParams.get("page")) || 1,
  );

  const productsPerPage = 12;
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadProducts(selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedBrands, minPrice, maxPrice, search]);

  useEffect(() => {
    const params = {};

    if (search) params.search = search;

    if (selectedCategory) {
      params.category = selectedCategory;
    }

    if (selectedBrands.length > 0) {
      params.brands = selectedBrands.join(",");
    }

    if (minPrice) params.min = minPrice;

    if (maxPrice) params.max = maxPrice;

    if (currentPage > 1) {
      params.page = currentPage;
    }

    setSearchParams(params);
  }, [
    search,
    selectedCategory,
    selectedBrands,
    minPrice,
    maxPrice,
    currentPage,
    setSearchParams,
  ]);

  async function loadProducts(category = "") {
    try {
      setIsFetching(true);
      setError("");

      const data = category
        ? await getProductsByCategory(category)
        : await getProducts(194, 0);

      setProducts(data.products);
      setTotal(data.total);

      const uniqueBrands = [
        ...new Set(
          data.products.map((product) => product.brand).filter(Boolean),
        ),
      ].sort();

      setBrands(uniqueBrands);

      // Reset brand filter whenever category changes
      setSelectedBrands([]);
    } catch (error) {
      console.error(error);
      setError("Failed to load products.");
    } finally {
      setIsFetching(false);
    }
  }

  async function loadCategories() {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  }

  function applyPriceFilter() {
    setMinPrice(minPriceInput);
    setMaxPrice(maxPriceInput);
  }

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (search.trim() !== "") {
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // Brand Filter
    if (selectedBrands.length > 0) {
      filtered = filtered.filter((product) =>
        selectedBrands.includes(product.brand),
      );
    }

    // Min Price
    if (minPrice !== "") {
      filtered = filtered.filter(
        (product) => product.price >= Number(minPrice),
      );
    }

    // Max Price
    if (maxPrice !== "") {
      filtered = filtered.filter(
        (product) => product.price <= Number(maxPrice),
      );
    }

    return filtered;
  }, [products, search, selectedBrands, minPrice, maxPrice]);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage,
  );

  if (error) {
    return <h2 className="status">{error}</h2>;
  }

  return (
    <main className="container">
      {/* <Navbar search={search} setSearch={setSearch} /> */}
      <div className="layout">
        <Filters
          categories={categories}
          brands={brands}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedBrands={selectedBrands}
          setSelectedBrands={setSelectedBrands}
          minPriceInput={minPriceInput}
          setMinPriceInput={setMinPriceInput}
          maxPriceInput={maxPriceInput}
          setMaxPriceInput={setMaxPriceInput}
          applyPriceFilter={applyPriceFilter}
        />

        <section className="content">
          <div className="page-header">
            <h1 className="page-title">
              Products
              <span>{filteredProducts.length}</span>
            </h1>

            {isFetching && <div className="loader-dot"></div>}
          </div>

          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <h3>No products found.</h3>
            )}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />
        </section>
      </div>
    </main>
  );
}
