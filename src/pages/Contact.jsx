import React from "react";
import "./Contact.css";

const Contact = () => {
    return (
        <div className="contact-page">

            <div className="contact-header">
                <h2>Contact Us</h2>
                <p>We’d love to hear from you! Reach out to us anytime.</p>
            </div>

            <div className="contact-container">

                {/* Contact Form */}
                <div className="contact-form">
                    <h3>Send us a Message</h3>
                    <form>
                        <input type="text" placeholder="Your Name" required />
                        <input type="email" placeholder="Your Email" required />
                        <input type="text" placeholder="Phone Number" />
                        <textarea placeholder="Your Message" rows="5"></textarea>

                        <button type="submit">Send Message</button>
                    </form>
                </div>

                {/* Contact Details */}
                <div className="contact-info">
                    <h3>Get in Touch</h3>

                    <p><i className="fa-solid fa-location-dot"></i> New Delhi, India</p>
                    <p><i className="fa-solid fa-phone"></i> +91 7827812566</p>
                    <p><i className="fa-solid fa-envelope"></i> princekr16062002@gmail.com</p>

                    <h4>Follow Us</h4>
                    <div className="social-icons">
                        <i className="fa-brands fa-facebook"></i>
                        <i className="fa-brands fa-instagram"></i>
                        <i className="fa-brands fa-youtube"></i>
                        <i className="fa-brands fa-x-twitter"></i>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Contact;
