import React from "react";
import "./About.css";
import topImage from "../assets/images/8th.jpg";

const About = () => {
    return (
        <div className="about-page">
            <div
                className="about-hero"
                style={{ backgroundImage: `url(${topImage})` }}
            >
                <div className="overlay"></div>
                <h1 className="about-title">About NGOcare Foundation</h1>
            </div>
            <div className="about-content">
                <h2>Who We Are</h2>
                <p>
                    NGOcare Foundation is a community-driven non-profit dedicated
                    to empowering underprivileged families through education,
                    healthcare, food support, and community development programs.
                </p>

                <h2>Our Mission</h2>
                <p>
                    To bring sustainable change by improving access to education,
                    promoting health awareness, and creating opportunities for
                    marginalized communities.
                </p>

                <h2>Our Vision</h2>
                <p>
                    A world where every child gets education, every family eats
                    nutritious food, and every person lives with dignity.
                </p>
            </div>
            <div className="about-stats">
                <div className="stat-box">
                    <h3>00</h3>
                    <p>Meals Served</p>
                </div>

                <div className="stat-box">
                    <h3>00</h3>
                    <p>Children Educated</p>
                </div>

                <div className="stat-box">
                    <h3>00</h3>
                    <p>Medical Camps Organized</p>
                </div>

                <div className="stat-box">
                    <h3>00</h3>
                    <p>Active Volunteers</p>
                </div>
            </div>
        </div>
    );
};

export default About;
