export default function Navbar({ search, setSearch }) {
  return (
    <header className="navbar">
      <h1 className="logo">🛍 Product Store</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      <div className="profile">👤</div>
    </header>
  );
}
