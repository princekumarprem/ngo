
import React, { useState } from "react";
import axios from "axios";
import "./DonatePage.css";

const API_BASE_URL =
    process.env.REACT_APP_API_URL;

const DonatePage = () => {
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [customAmount, setCustomAmount] = useState("");
    const [selectedCheck, setSelectedCheck] = useState(null);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const [isProcessing, setIsProcessing] = useState(false);

    const amounts = [100, 500, 1000];

    // ---------------------- RAZORPAY SCRIPT LOADER ----------------------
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

    const handleCopy = (text) => {
        navigator.clipboard
            .writeText(text)
            .then(() => alert("Copied to clipboard!"))
            .catch(() => alert("Copy failed"));
    };

    // ---------------------- HANDLE DONATION ----------------------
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
                alert("Failed to load payment gateway. Please try again.");
                setIsProcessing(false);
                return;
            }


            const { data } = await axios.post(`${API_BASE_URL}/payments/create-order`, {
                name,
                email,
                amount: amountToPay,
            });

            if (!data || !data.order || !data.order.id) {
                console.error("Unexpected create-order response:", data);
                alert("Order creation failed");
                setIsProcessing(false);
                return;
            }

            const { order, key } = data;


            const options = {

                key: key || import.meta?.env?.VITE_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency || "INR",
                name: "NGOcare Foundation",
                description: "Donation Payment",
                order_id: order.id,

                prefill: {
                    name,
                    email,
                },

                handler: async function (response) {

                    try {

                        await axios.post(`${API_BASE_URL}/payments/verify`, {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        });

                        alert("Thank you for your generous donation! you will receive a confirmation email shortly");
                    } catch (err) {
                        console.error("Verification failed:", err);
                        alert(
                            "Payment captured but verification failed. Please contact us with your payment ID."
                        );
                    } finally {
                        setIsProcessing(false);
                    }
                },

                theme: {
                    color: "#2563eb",
                },

                modal: {
                    ondismiss: function () {
                        setIsProcessing(false);
                        alert("Payment cancelled");
                    },
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (err) {
            console.error(err);
            alert("Failed to initiate payment. Please try again.");
            setIsProcessing(false);
        }
    };

    return (
        <>
            <div className="donate-container">
                <div className="donate-left">
                    <h1>Every Donation Brings Hope</h1>
                    <p>
                        Your contribution helps feed hungry families, support children’s
                        education, and provide essential healthcare.
                    </p>

                    <ul>
                        <li>₹100 – Feed one child for a day</li>
                        <li>₹500 – Support a family with essentials</li>
                        <li>₹1000 – Provide meals to multiple communities</li>
                    </ul>
                </div>

                <div className="donate-right">
                    <h2>Choose Your Amount</h2>


                    <div className="donate-amount-buttons">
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


                    <input
                        type="number"
                        placeholder="Enter custom amount"
                        value={customAmount}
                        onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setSelectedAmount(null);
                        }}
                        className="donate-input"
                        min="0"
                        disabled={isProcessing}
                    />


                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="donate-input"
                        disabled={isProcessing}
                    />


                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="donate-input"
                        disabled={isProcessing}
                    />


                    <label className="donate-check">
                        <input
                            type="checkbox"
                            checked={selectedCheck === "gift"}
                            onChange={() => handleCheckbox("gift")}
                            disabled={isProcessing}
                        />
                        Dedicate this gift
                    </label>

                    <label className="donate-check">
                        <input
                            type="checkbox"
                            checked={selectedCheck === "extra"}
                            onChange={() => handleCheckbox("extra")}
                            disabled={isProcessing}
                        />
                        Add ₹5 extra to support operations
                    </label>


                    <button
                        className="donate-now-btn"
                        onClick={handleDonate}
                        disabled={isProcessing}
                    >
                        {isProcessing ? "Processing..." : "Donate Now"}
                    </button>
                </div>
            </div>

            {/* ---------------------- INFO SECTION ---------------------- */}
            <div className="donate-info-section">
                <div className="donate-box left-box">
                    <h2>DONATE BY CHECK</h2>

                    <p>
                        Make checks payable to <strong>NGOcare Foundation</strong>.
                    </p>

                    <div className="donate-address-box">
                        <div>
                            <p>The NGOcare Community</p>
                            <p>PO Box</p>
                            <p>South Delhi</p>
                            <p>Delhi</p>
                        </div>

                        <div>
                            <p>Registered under Section 12A & 80G</p>
                            <p>Registration No: 12A/DEL/2023/004567</p>
                        </div>

                        <button
                            className="copy-btn"
                            onClick={() =>
                                handleCopy(`
The NGOcare Community
PO Box
South Delhi
Delhi
Registration No: 12A/DEL/2023/004567`)
                            }
                        >
                            📋 COPY
                        </button>
                    </div>
                </div>

                <div className="donate-box right-box">
                    <h2>INTERNATIONAL DONATIONS</h2>

                    <p>
                        For international donations, bank-issued money orders in USD are
                        accepted.
                    </p>

                    <div className="donate-address-box">
                        <div>
                            <p>The NGOcare Community</p>
                            <p>PO Box</p>
                            <p>South Delhi</p>
                            <p>Delhi</p>
                        </div>

                        <div>
                            <p>Registered under Section 12A & 80G</p>
                            <p>Registration No: 12A/DEL/2023/004567</p>
                        </div>

                        <button
                            className="copy-btn"
                            onClick={() =>
                                handleCopy(`
The NGOcare Community
PO Box
South Delhi
Delhi
Registration No: 12A/DEL/2023/004567`)
                            }
                        >
                            📋 COPY
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default DonatePage;