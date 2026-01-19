import React from 'react';

const Feature = () => {
    return (
        <div id="features" className="container-fluid bg-primary overflow-hidden my-5 px-lg-0">
            <div className="container feature px-lg-0">
                <div className="row g-0 mx-lg-0">
                    <div className="col-lg-6 feature-text py-5 wow fadeIn" data-wow-delay="0.1s">
                        <div className="p-lg-5 ps-lg-0">
                            <p className="d-inline-block border rounded-pill text-light py-1 px-4">Features</p>
                            <h1 className="text-white mb-4">Why Choose Us</h1>
                            <div className="text-white mb-4 pb-2">
                                <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#ffffff', marginTop: '20px', marginBottom: '10px' }}>1. Real Local Confidence, Not Just Data</h3>
                                <p style={{ fontSize: '15px', color: '#ffffff', marginBottom: '15px' }}>
                                    Other platforms offer fragmented lists, but we provide verified local reviews and foreigner acceptance ratings. This ensures you are matched with the most reliable clinic, not just the closest one. (Key: Reliable local-verified data)
                                </p>

                                <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#ffffff', marginTop: '20px', marginBottom: '10px' }}>2. 24/7 Care & Instant Support</h3>
                                <p style={{ fontSize: '15px', color: '#ffffff', marginBottom: '15px' }}>
                                    Getting sick late at night with a language barrier is stressful. Our 24-hour Hybrid Consultation (AI + Human) guarantees immediate attention. We are your local contact, always available to help you find care right now. (Key: Immediate, 24-hour hybrid response)
                                </p>

                                <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#ffffff', marginTop: '20px', marginBottom: '10px' }}>3. One-Stop Booking, Zero Hassle</h3>
                                <p style={{ fontSize: '15px', color: '#ffffff', marginBottom: '5px' }}>
                                    We go beyond recommendations. We proxy-book the appointment for you, handling all multilingual communications. We confirm you only travel to an available slot. (Key: Complete support up to confirmed booking)
                                </p>
                            </div>
                            <div className="row g-4">
                                <div className="col-6">
                                    <div className="d-flex align-items-center">
                                        <div className="d-flex flex-shrink-0 align-items-center justify-content-center rounded-circle bg-light" style={{ width: '55px', height: '55px' }}>
                                            <i className="fa fa-user-md text-primary"></i>
                                        </div>
                                        <div className="ms-4">
                                            <h6 className="text-white mb-0">Experience</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="d-flex align-items-center">
                                        <div className="d-flex flex-shrink-0 align-items-center justify-content-center rounded-circle bg-light" style={{ width: '55px', height: '55px' }}>
                                            <i className="fa fa-check text-primary"></i>
                                        </div>
                                        <div className="ms-4">
                                            <h6 className="text-white mb-0">Fast</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="d-flex align-items-center">
                                        <div className="d-flex flex-shrink-0 align-items-center justify-content-center rounded-circle bg-light" style={{ width: '55px', height: '55px' }}>
                                            <i className="fa fa-comment-medical text-primary"></i>
                                        </div>
                                        <div className="ms-4">
                                            <h6 className="text-white mb-0">Free</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="d-flex align-items-center">
                                        <div className="d-flex flex-shrink-0 align-items-center justify-content-center rounded-circle bg-light" style={{ width: '55px', height: '55px' }}>
                                            <i className="fa fa-headphones text-primary"></i>
                                        </div>
                                        <div className="ms-4">
                                            <h6 className="text-white mb-0">Where</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 pe-lg-0 wow fadeIn" data-wow-delay="0.5s" style={{ minHeight: '400px' }}>
                        <div className="position-relative h-100">
                            <img className="position-absolute img-fluid w-100 h-100" src="/img/feature.jpg" style={{ objectFit: 'cover' }} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Feature;
