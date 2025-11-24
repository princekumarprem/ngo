import React from "react";
import "./OurWork.css";
import bgImage from "../assets/images/9th.jpg";

const OurWork = () => {
    return (
        <div className="ourwork-page">
            <div className="hero-section">
                <img src={bgImage} alt="banner" className="hero-img" />
                <h1 className="hero-title">Basket of Care Solutions</h1>
            </div>
            <p className="description">
                Our customised care interventions are designed to transform and enable
                children under our care to be self-reliant contributing members of the society.
                We empower vulnerable families to become financially independent and
                create safe environments for children.
            </p>
            <div className="card-grid">
                <div className="work-card">
                    <div className="icon-circle green">
                        <i className="fa-solid fa-people-group"></i>
                    </div>
                    <h3>Family Strengthening</h3>
                    <p>Helping vulnerable families become self-reliant...</p>
                    <a className="read-more" href="#">Read more →</a>
                </div>
                <div className="work-card">
                    <div className="icon-circle green">
                        <i className="fa-solid fa-hand-holding-heart"></i>

                    </div>
                    <h3>Kinship Care</h3>
                    <p>Parental care among next of kin families.</p>
                    <a className="read-more" href="#">Read more →</a>
                </div>
                <div className="work-card">
                    <div className="icon-circle blue">
                        <i className="fa-solid fa-children"></i>
                    </div>
                    <h3>Individual Foster Care</h3>
                    <p>Quality childcare in certified foster families.</p>
                    <a className="read-more" href="#">Read more →</a>
                </div>
                <div className="work-card">
                    <div className="icon-circle lightgreen">
                        <i className="fa-solid fa-house-chimney-crack"></i>
                    </div>
                    <h3>Emergency Child Care</h3>
                    <p>Relief and rehabilitation during emergencies.</p>
                    <a className="read-more" href="#">Read more →</a>
                </div>
                <div className="work-card">
                    <div className="icon-circle orange">
                        <i className="fa-solid fa-book-open-reader"></i>
                    </div>
                    <h3>Education & Youth Skilling</h3>
                    <p>
                        Ensuring quality and value-based education for children and
                        supporting youth in skilling for self-reliance
                    </p>
                    <a className="read-more" href="#">Read more →</a>
                </div>
                <div className="work-card">
                    <div className="icon-circle skyblue">
                        <i className="fa-solid fa-people-roof"></i>
                    </div>
                    <h3>Family Like Care</h3>
                    <p>Committed to provide a caring family to every child without parental care</p>
                    <a className="read-more" href="#">Read more →</a>
                </div>
                <div className="work-card">
                    <div className="icon-circle pink">
                        <i className="fa-solid fa-house-medical"></i>
                    </div>
                    <h3>Short Stay Homes</h3>
                    <p>Creating safe spaces for children in distress</p>
                    <a className="read-more" href="#">Read more →</a>
                </div>
                <div className="work-card">
                    <div className="icon-circle lightgreen">
                        <i className="fa-solid fa-wheelchair-move"></i>
                    </div>
                    <h3>Special Needs Childcare</h3>
                    <p>
                        Focusing on specialised long-term care for differently abled children
                        without parental care
                    </p>
                    <a className="read-more" href="#">Read more →</a>
                </div>

            </div>
        </div>
    );
};

export default OurWork;
