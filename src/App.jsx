import { BrowserRouter, Routes, Route } from "react-router";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { AuthProvider } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";
import { useAuth } from "./context/UseAuthContext";
import Cart from "./components/Cart";
import SalesPage from "./pages/SalesPage";
import OrdersPage from "./pages/OrdersPage";
import ValidateProductId from "./ValidateProductId";
import ProductsPage from "./pages/ProductsPage";
import ProductsFormPage from "./pages/ProductsFormPage";
import ProtectedRoute from "./ProtectedRoute";
import Navbar from "./components/Navbar";
import { ProductsProvider } from "./context/ProductsContext";
import NotFound from "./pages/NotFound";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <SessionRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

function SessionRoutes() {
  const { user } = useAuth();
  return (
    <ProductsProvider key={user?.email ?? "guest"}>
      <main className="container mx-auto px-4 sm:px-10">
        <Navbar />
        <ToastContainer position="bottom-right" theme="dark" />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Sección de rutas protegidas */}
          <Route element={<ProtectedRoute />}>
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/getallproducts" element={<ProductsPage catalog />} />
          </Route>
          <Route element={<ProtectedRoute customerOnly />}>
            <Route path="/cart" element={<Cart />} />
            <Route path="/sale" element={<SalesPage />} />
          </Route>
          <Route element={<ProtectedRoute adminOnly />}>
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/add-product" element={<ProductsFormPage />} />
            <Route path="/products/:id" element={<ValidateProductId><ProductsFormPage /></ValidateProductId>} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </ProductsProvider>
  );
}

export default App;
