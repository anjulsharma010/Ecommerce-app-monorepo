import { NavLink, Route, Routes } from "react-router-dom";
import RequireAuth from "./components/RequireAuth.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ProductFormPage from "./pages/ProductFormPage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";

function AdminLayout() {
  const { user, logout } = useAuth();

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
        <div className="sidebar__footer">
          {user?.email && (
            <p className="sidebar__user" title={user.email}>
              {user.name || user.email}
            </p>
          )}
          <button type="button" className="sidebar__logout" onClick={logout}>
            Log out
          </button>
        </div>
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

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route
        path="/*"
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      />
    </Routes>
  );
}