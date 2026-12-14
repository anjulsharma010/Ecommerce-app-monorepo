import { NavLink, Route, Routes } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage.jsx";
import ProductFormPage from "./pages/ProductFormPage.jsx";

export default function App() {
  return (
    <div className="admin-shell">
      <aside className="sidebar">
        <div className="sidebar__brand">
          <span>Laced Up</span>
          <small>Admin</small>
        </div>
        <nav>
          <NavLink to="/" end>
            Products
          </NavLink>
          <NavLink to="/products/new">Add product</NavLink>
        </nav>
      </aside>

      <div className="admin-main">
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/products/new" element={<ProductFormPage />} />
          <Route path="/products/:id/edit" element={<ProductFormPage />} />
        </Routes>
      </div>
    </div>
  );
}
