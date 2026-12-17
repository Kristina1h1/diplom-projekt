import React, { useState, useEffect } from "react";
import Admin from "../admin/Admin";
import Header from "../header/Header";
import Hero from "../hero/Hero";
import About from "../about/About";
import Cats from "../cats/Cats";
import CatModal from "../cats/CatModal";
import Kittens from "../kittens/Kittens";
import Gallery from "../gallery/Gallery";
import Contact from "../contact/Contact";
import Footer from "../footer/Footer";
import ScrollToTop from "../ScrollToTop/ScrollToTop";
import { cats } from "../../data/cats";
import { supabase } from "../../supabase";
import "./App.css";

function App() {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("catTheme") || "light";
    });

    const [selectedCat, setSelectedCat] = useState(null);

    const [kittensData, setKittensData] = useState([]);

    useEffect(() => {
        const fetchKittens = async () => {
            const { data, error } = await supabase
                .from('kittens')
                .select('*');

            if (error) {
                console.error("Ошибка загрузки котят:", error);
            } else {
                setKittensData(data);
            }
        };

        fetchKittens();
    }, []);

    useEffect(() => {
        if (theme === "dark") {
            document.body.classList.add("dark");
        } else {
            document.body.classList.remove("dark");
        }
        localStorage.setItem("catTheme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };
    const handleOpenCat = (cat) => setSelectedCat(cat);
    const handleCloseModal = () => setSelectedCat(null);

    if (window.location.pathname === "/admin") {
    return <Admin />;
  }

    return (
        <div className="App">
            <Header theme={theme} toggleTheme={toggleTheme} />

            <main>
                <Hero />
                <About />
                <Cats cats={cats} onOpenCat={handleOpenCat} />
                <Kittens kittens={kittensData} onOpenCat={handleOpenCat} />
                <Gallery />
                <Contact />
            </main>
            
            <Footer />
            <ScrollToTop />
            <CatModal cat={selectedCat} onClose={handleCloseModal} />
        </div>
    );
}


export default App;