// import React, { Component } from 'react';
// import "./Footer.css";
// import { Link } from "react-router-dom";


// export default class Footer extends Component {
//     render() {
//         return (
//             <footer className="footer light-footer">

//                 {/* 🔥 Newsletter Section TOP pe hona chahiye */}
//                 <div className="newsletter-wrapper">
//                     <h2>SUBSCRIBE TO THE</h2>
//                     <h1>LATEST NEWS</h1>

//                     <div className="newsletter-row">
//                         <input type="text" placeholder="First Name" />
//                         <input type="text" placeholder="Last Name" />
//                         <input type="email" placeholder="Enter your email" className="wide-input" />
//                         <button className="subscribe-btn">SUBSCRIBE</button>
//                     </div>
//                 </div>
//                 <div className="footer-container">

//                     <div className="footer-section brand">
//                         <h2 className="footer-logo">NGO<span className="highlight">Care</span></h2>
//                         <p>
//                             We are committed to helping children, women, and communities by providing
//                             education, healthcare, and support to build a better future.
//                         </p>

//                         <div className="footer-social">
//                             <a href="https://www.facebook.com/princekumar.443187/" target="_blank">
//                                 <i className="fa-brands fa-facebook"></i>
//                             </a>
//                             <a href="#"><i className="fa-brands fa-instagram"></i></a>
//                             <a href="#"><i className="fa-brands fa-twitter"></i></a>
//                             <a href="#"><i className="fa-brands fa-google"></i></a>
//                         </div>
//                     </div>

//                     <div className="footer-section quick-links">
//                         <h3>Quick Links</h3>
//                         <ul>
//                             <li><a href="#">About Us</a></li>
//                             <li><a href="#">Our Mission</a></li>
//                             <li><Link to="/donate">Donate</Link></li>
//                             <li><a href="#">Programs</a></li>
//                             <li><a href="#">Contact</a></li>
//                         </ul>
//                     </div>

//                     <div className="footer-section support-links">
//                         <h3>Support</h3>
//                         <ul>
//                             <li><a href="#">Volunteer</a></li>
//                             <li><a href="#">Partner With Us</a></li>
//                             <li><a href="#">Sponsor a Child</a></li>
//                             <li><a href="#">Help & FAQs</a></li>
//                         </ul>
//                     </div>

//                     <div className="footer-section contact-links">
//                         <h3>Contact Us</h3>
//                         <p>Email: princekr16062002@gmail.com</p>
//                         <p>Phone: +91 7827812566</p>
//                         <p>Address: New Delhi, India</p>
//                     </div>

//                 </div>

//                 <div className="footer-bottom">
//                     <p>© 2025 NGO Care |Jay Hind</p>
//                 </div>
//             </footer>
//         )
//     }
// }
import React, { Component } from 'react';
import "./Footer.css";
import axios from "axios";
import { Link } from "react-router-dom";

const API_BASE_URL = process.env.REACT_APP_API_URL;

export default class Footer extends Component {

    state = {
        firstName: "",
        lastName: "",
        email: "",
        message: "",        // Success / error message
        messageType: "",    // "success" or "error"
    };

    handleInput = (e) => {
        this.setState({ [e.target.name]: e.target.value });
    };

    handleSubscribe = async () => {
        const { firstName, lastName, email } = this.state;

        if (!firstName || !lastName || !email) {
            this.setState({ message: "All fields are required!", messageType: "error" });
            return;
        }

        try {
            const res = await axios.post(
                `${API_BASE_URL}/subscribers/`,
                { firstName, lastName, email }
            );

            this.setState({
                message: "Subscribed successfully! 🎉",
                messageType: "success",
                firstName: "",
                lastName: "",
                email: ""
            });

        } catch (err) {
            console.error(err);
            this.setState({
                message: "Subscription failed! Try again.",
                messageType: "error"
            });
        }
    };

    render() {
        const { firstName, lastName, email, message, messageType } = this.state;

        return (
            <footer className="footer light-footer">


                <div className="newsletter-wrapper">
                    <h2>SUBSCRIBE TO THE</h2>
                    <h1>LATEST NEWS</h1>

                    <div className="newsletter-row">

                        <input
                            type="text"
                            name="firstName"
                            placeholder="First Name"
                            value={firstName}
                            onChange={this.handleInput}
                        />

                        <input
                            type="text"
                            name="lastName"
                            placeholder="Last Name"
                            value={lastName}
                            onChange={this.handleInput}
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            className="wide-input"
                            value={email}
                            onChange={this.handleInput}
                        />

                        <button
                            className="subscribe-btn"
                            onClick={this.handleSubscribe}
                        >
                            SUBSCRIBE
                        </button>
                    </div>

                    {/* Success / Error message */}
                    {message && (
                        <p
                            className={
                                messageType === "success"
                                    ? "subscribe-success"
                                    : "subscribe-error"
                            }
                            style={{ marginTop: "10px" }}
                        >
                            {message}
                        </p>
                    )}
                </div>

                <div className="footer-container">

                    <div className="footer-section brand">
                        <h2 className="footer-logo">NGO<span className="highlight">Care</span></h2>
                        <p>
                            We are committed to helping children, women, and communities by providing
                            education, healthcare, and support to build a better future.
                        </p>

                        <div className="footer-social">
                            <a href="https://www.facebook.com/princekumar.443187/" target="_blank">
                                <i className="fa-brands fa-facebook"></i>
                            </a>
                            <a href="#"><i className="fa-brands fa-instagram"></i></a>
                            <a href="#"><i className="fa-brands fa-twitter"></i></a>
                            <a href="#"><i className="fa-brands fa-google"></i></a>
                        </div>
                    </div>

                    <div className="footer-section quick-links">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Our Mission</a></li>
                            <li><Link to="/donate">Donate</Link></li>
                            <li><a href="#">Programs</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-section support-links">
                        <h3>Support</h3>
                        <ul>
                            <li><a href="#">Volunteer</a></li>
                            <li><a href="#">Partner With Us</a></li>
                            <li><a href="#">Sponsor a Child</a></li>
                            <li><a href="#">Help & FAQs</a></li>
                        </ul>
                    </div>

                    <div className="footer-section contact-links">
                        <h3>Contact Us</h3>
                        <p>Email: princekr16062002@gmail.com</p>
                        <p>Phone: +91 7827812566</p>
                        <p>Address: New Delhi, India</p>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>© 2025 NGO Care | Jay Hind</p>
                </div>
            </footer>
        )
    }
}
