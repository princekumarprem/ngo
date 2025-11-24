import React from "react";
import Masonry from "react-masonry-css";
import "./Media.css";

import img1 from "../assets/images/1st.jpg";
import img2 from "../assets/images/2nd.jpg";
import img3 from "../assets/images/3rd.jpg";
import img4 from "../assets/images/4th.jpg";
import img5 from "../assets/images/5th.jpg";
import img6 from "../assets/images/6th.jpeg";

const images = [
    require("../assets/images/1st.jpg"),
    require("../assets/images/2nd.jpg"),
    require("../assets/images/3rd.jpg"),
    require("../assets/images/4th.jpg"),
    require("../assets/images/5th.jpg"),
    require("../assets/images/6th.jpeg"),
];


const videos = [
    { id: 1, url: "https://www.youtube.com/embed/ysz5S6PUM-U", title: "NGO Highlight" },
    { id: 2, url: "https://www.youtube.com/embed/tgbNymZ7vqY", title: "Volunteer Story" },
];

const impactStories = [
    {
        title: "Education Support",
        desc: "We enrolled 120+ children into quality education programs.",
        img: "/stories/edu.jpg",
    },
    {
        title: "Food Distribution",
        desc: "Daily meals provided to 500+ families during crisis.",
        img: "/stories/food.jpg",
    },
    {
        title: "Women Empowerment",
        desc: "Skill development training for 300+ women.",
        img: "/stories/women.jpg",
    },
];

export const Media = () => {
    return (
        <div className="media-container">

            {/* Hero */}
            <section className="media-hero">
                <div className="hero-inner">
                    <h1>Our Media & Impact</h1>
                    <p>Explore our journey through pictures, videos and real stories — real people, real change.</p>
                </div>
            </section>
            <section className="impact-section">
                <h2>Impact Stories</h2>
                <div className="impact-grid">
                    {impactStories.map((s, i) => (
                        <article key={i} className="impact-card fadeIn">
                            <div className="impact-img-wrap">
                                <img src={s.img} alt={s.title} />
                            </div>
                            <div className="impact-content">
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Videos */}
            <section className="video-section">
                <h2>Our Videos</h2>
                <div className="video-grid">
                    {videos.map((v) => (
                        <div className="video-card fadeIn" key={v.id}>
                            <div className="iframe-wrap">
                                <iframe
                                    src={v.url}
                                    title={v.title}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                            <p className="video-title">{v.title}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Photo Gallery */}
            <section className="gallery-section">
                <h2>Photo Gallery</h2>
                <Masonry
                    breakpointCols={{ default: 3, 1024: 3, 800: 2, 500: 1 }}
                    className="my-masonry-grid"
                    columnClassName="my-masonry-grid_column"
                >
                    {images.map((src, idx) => (
                        <div className="gallery-item fadeIn" key={idx}>
                            <img src={src} alt={`Gallery ${idx + 1}`} />
                        </div>
                    ))}
                </Masonry>
            </section>

        </div>
    );
};

export default Media;
