import React, { useState } from "react";
import "./JoinUs.css";
import bgImage from "../assets/images/7th.jpg";

const JoinUs = () => {

    const [selectedCheck, setSelectedCheck] = useState(null);

    const handleCheck = (value) => {
        setSelectedCheck(value);
    };

    return (
        <div className="join-container">
            <div
                className="join-bg"
                style={{ backgroundImage: `url(${bgImage})` }}
            ></div>

            <div className="join-wrapper">
                <div className="join-left">
                    <h1>TOGETHER WE CAN BRING HOPE</h1>
                    <p>
                        Your support helps children and families receive food,
                        education, healthcare, and a brighter future.
                    </p>

                    <p>
                        Join hands with us and make a real difference in
                        someone's life today. Even a small help can bring a
                        big change!
                    </p>

                    <ul>
                        <li>₹100 feeds one child.</li>
                        <li>₹500 supports a family.</li>
                        <li>₹1000 helps a whole community.</li>
                        <li>Your contribution creates hope.</li>
                    </ul>
                </div>
                <div className="join-right">
                    <h2>Give Food • Give Hope</h2>

                    <div className="amount-buttons">
                        <button>₹100</button>
                        <button>₹200</button>
                        <button>₹500</button>
                        <button>Other</button>
                    </div>

                    <input
                        type="text"
                        placeholder="Enter custom amount"
                        className="join-input"
                    />
                    <label className="join-check">
                        <input
                            type="checkbox"
                            checked={selectedCheck === "gift"}
                            onChange={() =>
                                handleCheck(selectedCheck === "gift" ? null : "gift")
                            }
                        />
                        Dedicate this gift
                    </label>
                    <label className="join-check">
                        <input
                            type="checkbox"
                            checked={selectedCheck === "extra"}
                            onChange={() =>
                                handleCheck(selectedCheck === "extra" ? null : "extra")
                            }
                        />
                        Add ₹5 extra to support operations
                    </label>

                    <button className="join-donate-btn">Donate Now</button>
                </div>
            </div>
        </div>
    );
};

export default JoinUs;
