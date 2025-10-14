import { Routes, Route, useLocation, useMatch, matchPath } from "react-router-dom";
import NavBar from "./components/organisms/Navbar.jsx";
import Footer from "./components/atoms/Footer.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Login from "./pages/Login.jsx";
import FixedFooter from "./components/atoms/FixedFooter.jsx";
import Register from "./pages/Register.jsx";
import Cart from "./pages/Cart.jsx";
import Blog from "./pages/Blog.jsx";
import Contact from "./pages/Contact.jsx";
import Nosotros from "./pages/Nosotros.jsx"; 
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const { pathname } = useLocation();
  const isNotFound = !["/", "/products", "/products/:id", "/login", "/register", "/cart", "/blog", "/contacto", "/nosotros"].some(p => matchPath(p, pathname));
  const hideFooter = ["/login", "/register", "/cart", "/contacto", "/nosotros"].includes(pathname) || !!useMatch("/products/:id", ) || isNotFound;
  const hideFixedFooter = ["/", "/products", "/blog"].includes(pathname) || isNotFound;
  const hideNavBar = ["/register", "/login", ].includes(pathname); 

  return (
    <>
      {!hideNavBar && <NavBar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/nosotros" element={<Nosotros />} /> 
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!hideFooter && <Footer />}
      {!hideFixedFooter && <FixedFooter />}
    </>
  );
}
