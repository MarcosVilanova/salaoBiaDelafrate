import {createElement, lazy, StrictMode, Suspense} from "react";
import {createRoot} from "react-dom/client";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

/* COMPONENTES */
import Navbar from "./components/navbar/Navbar.jsx";
import Footer from "./components/footer/footer.jsx";
import ScrollToTop from "./components/scroll-to-top/ScrollToTop.jsx";
/* PÁGINAS */
import HomePage from "./pages/home/HomePage.jsx";
const contactPage = lazy(() => import("./pages/contact/ContactPage.jsx"));
const productsPage = lazy(() => import("./pages/products/ProductsPage.jsx"));
import "./index.css";


createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <Navbar/>
            <ScrollToTop/>
            <Suspense fallback={null}>
                <Routes>
                    <Route path="/" element={<HomePage/>}/>
                    <Route path="/contato" element={createElement(contactPage)}/>
                    <Route path="/produtos" element={createElement(productsPage)}/>
                </Routes>
            </Suspense>
            <Footer/>
        </BrowserRouter>
    </StrictMode>,
);
