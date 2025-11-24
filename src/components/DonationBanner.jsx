import React from "react";
import { Link } from "react-router-dom";
import "./DonationBanner.css";
import familyImg from "../assets/images/6th.jpeg";

const DonationBanner = () => {
    return (
        <section className="donation-banner">
            <div className="donation-left">
                <h1>
                    EVERY CHILD DESERVES A CHANCE
                    <br />
                    ONE BOOK. ONE CHILD. ONE FUTURE.
                </h1>

                <p className="donation-strong"><strong>₹100</strong> can change a child's life.</p>
                <p className="donation-sub">Your help gives hope to the children who need it the most.</p>

                <Link to="/join-us" className="join-btn">JOIN US →</Link>
            </div>

            <div className="donation-right">
                <img src={familyImg} alt="family" />
            </div>
        </section>
    );
};

export default DonationBanner;
