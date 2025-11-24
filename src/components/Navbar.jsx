import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg fixed-top custom-navbar px-4">
            <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
                <h1 className="logo-text m-0">
                    <span className="n-letter">N</span>
                    <span className="g-letter">G</span>
                    <span className="o-letter">O</span>
                    <span className="care-letter">Care</span>
                </h1>
            </Link>

            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
                aria-controls="navbarNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav mx-auto">
                    <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/our-work">Our Work</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/about">About Us</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/blog">Blog</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/media">Media</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/contact">Contact Us</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/join-us">Join Us</Link></li>
                </ul>

                <Link to="/donate" className="btn btn-danger donate-btn px-4">DONATE</Link>
            </div>

        </nav>
    );
}

export default Navbar;
