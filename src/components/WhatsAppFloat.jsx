import React from "react";
import "./WhatsAppFloat.css";
import whatsappLogo from "../assets/images/whatsapp.png"; // ← apna logo yaha import karo

const WhatsAppFloat = () => {
    return (
        <a
            href="https://wa.me/7827812566"  // ← yaha apna WhatsApp number dalo
            className="whatsapp-float"
            target="_blank"
            rel="noopener noreferrer"
        >
            <img src={whatsappLogo} alt="WhatsApp" className="whatsapp-icon" />
        </a>
    );
};

export default WhatsAppFloat;
