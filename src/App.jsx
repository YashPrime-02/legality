import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Home";
import ProductDetail from "./ProductDetail";
import Navbar from "./Navbar";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />

      <Routes>
        <Route
          path="/"
          element={<Home search={search} setSearch={setSearch} />}
        />

        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </>
  );
}

export default App;
