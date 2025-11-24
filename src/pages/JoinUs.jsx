import React, { useState } from "react";
import axios from "axios";
import "./JoinUs.css";
import bgImage from "../assets/images/7th.jpg";

const API_BASE_URL = process.env.REACT_APP_API_URL;

const JoinUs = () => {
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [customAmount, setCustomAmount] = useState("");
    const [selectedCheck, setSelectedCheck] = useState(null);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const [isProcessing, setIsProcessing] = useState(false);

    const amounts = [100, 200, 500];

    /* -----------------------------------------
        Load Razorpay Script
    ------------------------------------------ */
    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            if (window.Razorpay) {
                resolve(true);
                return;
            }

            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handleAmountClick = (amt) => {
        setSelectedAmount(amt);
        setCustomAmount("");
    };

    const handleCheckbox = (value) => {
        setSelectedCheck((prev) => (prev === value ? null : value));
    };

    /* -----------------------------------------
        PAYMENT HANDLER
    ------------------------------------------ */
    const handleDonate = async () => {
        const amountToPay = selectedAmount || Number(customAmount);

        if (!name || !email) {
            alert("Please enter your name and email");
            return;
        }

        if (!amountToPay || amountToPay < 100) {
            alert("Minimum donation amount is ₹100");
            return;
        }

        setIsProcessing(true);

        try {
            const scriptLoaded = await loadRazorpayScript();
            if (!scriptLoaded) {
                alert("Payment gateway failed to load.");
                setIsProcessing(false);
                return;
            }

            const { data } = await axios.post(`${API_BASE_URL}/payments/create-order`, {
                name,
                email,
                amount: amountToPay,
            });

            if (!data || !data.order) {
                alert("Order creation failed");
                return;
            }

            const { order, key } = data;

            const options = {
                key: key,
                amount: order.amount,
                currency: order.currency || "INR",
                name: "NGOcare Foundation",
                description: "Donation Payment",
                order_id: order.id,

                prefill: { name, email },

                handler: async function (response) {
                    try {
                        await axios.post(`${API_BASE_URL}/payments/verify`, {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        });

                        alert("Thank you for your generous donation!");
                    } catch (error) {
                        alert("Payment captured but verification failed.");
                    } finally {
                        setIsProcessing(false);
                    }
                },

                theme: { color: "#2563eb" },

                modal: {
                    ondismiss: () => {
                        setIsProcessing(false);
                        alert("Payment cancelled");
                    },
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (error) {
            console.log("Payment Error:", error);
            alert("Payment failed. Please try again.");
            setIsProcessing(false);
        }
    };

    return (
        <div className="join-container">
            <div
                className="join-bg"
                style={{ backgroundImage: `url(${bgImage})` }}
            ></div>

            <div className="join-wrapper">
                {/* LEFT SECTION */}
                <div className="join-left">
                    <h1>TOGETHER WE CAN BRING HOPE</h1>
                    <p>Your support helps children and families receive food, education, and healthcare.</p>

                    <ul>
                        <li>₹100 – Feed one child for a day</li>
                        <li>₹500 – Support a family with essentials</li>
                        <li>₹1000 – Provide meals to communities</li>
                    </ul>
                </div>

                {/* RIGHT SECTION (Same as DonatePage) */}
                <div className="join-right">
                    <h2>Choose Your Amount</h2>

                    {/* Amount Buttons */}
                    <div className="amount-buttons">
                        {amounts.map((amt) => (
                            <button
                                key={amt}
                                className={selectedAmount === amt ? "active" : ""}
                                onClick={() => handleAmountClick(amt)}
                                disabled={isProcessing}
                            >
                                ₹{amt}
                            </button>
                        ))}

                        <button
                            className={!selectedAmount && customAmount ? "active" : ""}
                            disabled={isProcessing}
                        >
                            Other
                        </button>
                    </div>

                    {/* Custom Amount */}
                    <input
                        type="number"
                        placeholder="Enter custom amount"
                        value={customAmount}
                        onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setSelectedAmount(null);
                        }}
                        className="join-input"
                        disabled={isProcessing}
                    />

                    {/* Name */}
                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="join-input"
                        disabled={isProcessing}
                    />

                    {/* Email */}
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="join-input"
                        disabled={isProcessing}
                    />

                    {/* Checkboxes */}
                    <label className="join-check">
                        <input
                            type="checkbox"
                            checked={selectedCheck === "gift"}
                            onChange={() => handleCheckbox("gift")}
                            disabled={isProcessing}
                        />
                        Dedicate this gift
                    </label>

                    <label className="join-check">
                        <input
                            type="checkbox"
                            checked={selectedCheck === "extra"}
                            onChange={() => handleCheckbox("extra")}
                            disabled={isProcessing}
                        />
                        Add ₹5 extra to support operations
                    </label>

                    {/* Donate Button */}
                    <button
                        className="join-donate-btn"
                        onClick={handleDonate}
                        disabled={isProcessing}
                    >
                        {isProcessing ? "Processing..." : "Donate Now"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default JoinUs;
