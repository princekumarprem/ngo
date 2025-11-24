import React from "react";
import "./WarImpact.css";
import img1 from "../assets/images/1st.jpg"; // tumhari image

function WarImpact() {
    return (
        <div className="war-impact-section">

            {/* Left Image */}
            <div className="war-left">
                <img src={img1} alt="child" />
            </div>

            {/* Right Content */}
            <div className="war-right">

                <h4 className="mission-tag">OUR MISSION: HELPING CHILDREN IN NEED</h4>

                <h1 className="main-heading">
                    MORE THAN <span>450 MILLION CHILDREN</span>
                    <br />ARE SUFFERING DUE TO POVERTY AND CRISIS.
                </h1>

                <div className="impact-points">

                    <div className="point">
                        <h3>TOWARDS A BRIGHTER FUTURE</h3>
                        <p>
                            We support children living in difficult conditions,
                            providing education, nutrition, and hope for a better tomorrow.
                        </p>
                    </div>

                    <div className="point">
                        <h3>RESTORING WHAT LIFE TAKES AWAY</h3>
                        <p>
                            Through care and guidance, we help children regain confidence,
                            joy, and the opportunity to dream again.
                        </p>
                    </div>

                    <div className="point">
                        <h3>WE SUPPORT, EMPOWER, AND UPLIFT</h3>
                        <p>
                            Even in their hardest moments, we offer support that helps
                            children rebuild their lives and futures.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default WarImpact;
