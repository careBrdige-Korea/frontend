import React from 'react';

const About = () => {
    return (
        <div id="about" className="container-xxl py-5">
            <div className="container">
                <div className="row g-5">
                    <div className="col-lg-6 wow fadeIn" data-wow-delay="0.1s">
                        <div className="d-flex flex-column mb-5">
                            <img className="img-fluid rounded w-75 align-self-end" src="/img/about-1.jpg" alt="" />
                            <img className="img-fluid rounded w-50 bg-white pt-3 pe-3" src="/img/about-2.jpg" alt="" style={{ marginTop: '-25%' }} />
                        </div>
                        <div className="mb-5"> </div>
                        <div className="mb-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                            <div><i className="far fa-check-circle text-primary me-3"></i>Hospital appointment</div>
                            <div><i className="far fa-check-circle text-primary me-3"></i>Pharmacy appointment</div>
                            <div><i className="far fa-check-circle text-primary me-3"></i>Language Assistance</div>
                            <div><i className="far fa-check-circle text-primary me-3"></i>Hospital Preparation</div>
                            <div><i className="far fa-check-circle text-primary me-3"></i>Medical Consultation Assistance</div>
                        </div>

                        <div style={{ marginTop: '15px', padding: '15px', backgroundColor: '#eaf4ff', borderRadius: '8px' }}>
                            <p style={{ fontSize: '16px', color: '#333', fontWeight: 600, margin: 0 }}>
                                → Get Started Now! Send us a message below and get an immediate reply from our team.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                        <p className="d-inline-block border rounded-pill py-1 px-4">About Us</p>
                        <h1 className="mb-4">How Can We Help You?</h1>

                        <section id="pwa-how-to-use" style={{ padding: '20px 15px', textAlign: 'center', maxWidth: '600px', margin: '0 auto', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', backgroundColor: '#f8f8f8' }}>
                            <p style={{ fontSize: '16px', marginBottom: '25px', color: '#ffffff' }}>Stop searching! CareBridge simplifies getting care into 3 quick steps.</p>

                            <div style={{ backgroundColor: 'white', borderRadius: '10px', padding: '15px', marginBottom: '15px', boxShadow: '0 2px 5px rgba(0, 0, 0, 0.05)', textAlign: 'left' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#4A90E2', marginTop: 0 }}>Step 1. Symptom Input & Instant Chat</h3>
                                <p style={{ margin: '5px 0 0 0', fontSize: '15px', color: '#333' }}><strong style={{ color: '#666' }}>You:</strong> "Fever over 38°C. Near Gangnam Station now."</p>
                                <p style={{ margin: '5px 0 0 0', fontSize: '15px' }}>
                                    <strong style={{ color: '#4A90E2' }}>CareBridge:</strong> <span style={{ fontWeight: 600 }}>24/7 AI</span> translates and classifies symptoms instantly. A local specialist jumps in for complex cases.
                                </p>
                            </div>

                            <div style={{ backgroundColor: 'white', borderRadius: '10px', padding: '15px', marginBottom: '15px', boxShadow: '0 2px 5px rgba(0, 0, 0, 0.05)', textAlign: 'left' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#5cb85c', marginTop: 0 }}>Step 2. Verified Local Match</h3>
                                <p style={{ margin: '5px 0 0 0', fontSize: '15px', color: '#333' }}><strong style={{ color: '#666' }}>You:</strong> "Which foreigner-friendly hospital is available right now?"</p>
                                <p style={{ margin: '5px 0 0 0', fontSize: '15px' }}>
                                    <strong style={{ color: '#5cb85c' }}>CareBridge:</strong> Our algorithm uses <span style={{ fontWeight: 600 }}>local reviews</span> and acceptance data to instantly recommend the <span style={{ fontWeight: 600 }}>3 most reliable hospitals</span> near you.
                                </p>
                            </div>

                            <div style={{ backgroundColor: 'white', borderRadius: '10px', padding: '15px', marginBottom: '20px', boxShadow: '0 2px 5px rgba(0, 0, 0, 0.05)', textAlign: 'left' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#f0ad4e', marginTop: 0 }}>Step 3. One-Stop Booking Confirmed</h3>
                                <p style={{ margin: '5px 0 0 0', fontSize: '15px', color: '#333' }}><strong style={{ color: '#666' }}>You:</strong> "Please book Hospital A for me."</p>
                                <p style={{ margin: '5px 0 0 0', fontSize: '15px' }}>
                                    <strong style={{ color: '#f0ad4e' }}>CareBridge:</strong> We <span style={{ fontWeight: 600 }}>proxy-book</span> and relay special requests. You just receive the <span style={{ fontWeight: 600 }}>final confirmation alert</span> and go.
                                </p>
                            </div>
                        </section>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default About;
