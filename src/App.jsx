import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import ProductView from "./pages/ProductView.jsx";
import Profile from "./pages/Profile.jsx";

export default function App() {
  const [vendor, setVendor] = useState("all");
  const [query, setQuery] = useState("");
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar vendor={vendor} onVendor={setVendor} query={query} onQuery={setQuery} cartCount={0} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home vendor={vendor} query={query} />} />
          <Route path="/product/:id" element={<ProductView />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
