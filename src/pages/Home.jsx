import React, { useEffect, useState } from "react";
import "./Home.css";

function Home() {
    const images = [
        require("../assets/images/1st.jpg"),
        require("../assets/images/2nd.jpg"),
        require("../assets/images/3rd.jpg"),
        require("../assets/images/4th.jpg"),
        require("../assets/images/5th.jpg"),
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <main className="hero-section">
            <div className="hero-left">
                <img src={images[currentIndex]} alt="Banner" />
            </div>
            <div className="hero-right">
                <h1>DONATE TODAY</h1>
                <h3>AND</h3>
                <h1>HELP CHANGE A CHILD’S LIFE</h1>
            </div>



        </main>
    );
}

export default Home;

