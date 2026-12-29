import React, { useState } from 'react'
import '../css/Home.css'
import MyCard from '../components/MyCard'
const Home = () => {
    const [userDetails, setUserDetails] = useState({
        name:"sumit",
        roll:"22",
        age:"28",
        mobile:"8978674578",
        address:"Tamluk"
    })

    return (
        <div>
            <main className="home-container">
                <section className="hero-section">
                    <h1>Welcome to My Website</h1>
                    <p>Your one-stop solution for web development services.</p>
                    <button className="cta-button">Get Started</button>
                </section>
                <MyCard userDetails={userDetails} setUserDetails={setUserDetails} />
                <section className="features-section">
                    <div className="feature-card">
                        <h3>Fast Performance</h3>
                        <p>Optimized and fast-loading website experiences for users.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Responsive Design</h3>
                        <p>Looks great on mobile, tablet, and desktop devices.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Clean Code</h3>
                        <p>Well-structured and maintainable code for scalability.</p>
                    </div>
                </section>
            </main>
            
        </div>
    )
}

export default Home

