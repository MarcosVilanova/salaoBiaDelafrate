import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

/* COMPONENTES */
import Navbar from "./components/navbar/Navbar.jsx";
import Footer from "./components/footer/footer.jsx";
import ScrollToTop from "./components/scroll-to-top/ScrollToTop.jsx";
/* PÁGINAS */
import HomePage from "./pages/home/HomePage.jsx";
import ContactPage from "./pages/contact/ContactPage.jsx";
import ProductsPage from "./pages/products/ProductsPage.jsx";
import "./index.css";


createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <Navbar/>
            <ScrollToTop/>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/contato" element={<ContactPage/>}/>
                <Route path="/produtos" element={<ProductsPage/>}/>
            </Routes>
            <Footer/>
        </BrowserRouter>
    </StrictMode>,
);
