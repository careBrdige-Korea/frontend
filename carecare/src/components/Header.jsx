import React from 'react';

const Header = () => {
    return (
        <div className="container-fluid header bg-primary p-0 mb-5">
            <div className="row g-0 align-items-center flex-column-reverse flex-lg-row">
                <div className="col-lg-6 p-5 wow fadeIn" data-wow-delay="0.1s">
                    <h2 className="text-white mb-3">Your Optimal Hospital Route, Guided by a Local Friend</h2>
                    <div className="text-white">Sick? Don't Worry. Get Instant Peace of Mind and Care, Just Like Asking a Local Friend!</div>
                    <div className="text-light mb-3">
                        That frustrating feeling of wishing you could "just ask a local friend" when you get sick in an unfamiliar place is now solved by our 24/7 Live Consultation service.
                    </div>
                    <div className="text-light mb-3">
                        Just tell us your symptoms and location. CareBridge will find hospitals verified by local reviews like your most trusted friend would,
                        providing the optimal treatment route and information, and connecting you one-stop to a confirmed reservation.
                    </div>

                    <div className="row g-4">
                        <div className="col-sm-4">
                            <div className="border-start border-light ps-4">
                                <h2 className="text-white mb-1" data-toggle="counter-up">5</h2>
                                <p className="text-light mb-0">Consultant</p>
                            </div>
                        </div>
                        <div className="col-sm-4">
                            <div className="border-start border-light ps-4">
                                <h2 className="text-white mb-1" data-toggle="counter-up">1423</h2>
                                <p className="text-light mb-0">Number of consultations in a year</p>
                            </div>
                        </div>
                        <div className="col-sm-4">
                            <div className="border-start border-light ps-4">
                                <h2 className="text-white mb-1" data-toggle="counter-up">10</h2>
                                <p className="text-light mb-0">Response time(minutes)</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                    <div className="owl-carousel header-carousel">
                        <div className="owl-carousel-item position-relative">
                            <img className="img-fluid" src="/img/carousel-1.jpg" alt="Local-Verified Recommendation" />
                            <div className="owl-carousel-text">
                                <h1 className="text-primary">Local-Verified Recommendation</h1>
                                <div className="text-primary">Experience the feeling of getting a recommendation from a trusted local</div>
                            </div>
                        </div>
                        <div className="owl-carousel-item position-relative">
                            <img className="img-fluid" src="/img/carousel-2.jpg" alt="Real-Time Consultation" />
                            <div className="owl-carousel-text">
                                <h1 className="text-primary">Real-Time Consultation</h1>
                                <div className="text-primary">A friend is instantly available by your side to help you find a hospital.</div>
                            </div>
                        </div>
                        <div className="owl-carousel-item position-relative">
                            <img className="img-fluid" src="/img/carousel-3.jpg" alt="One-Stop Booking" />
                            <div className="owl-carousel-text">
                                <h1 className="text-primary">One-Stop Booking (Available Clinics Only)</h1>
                                <div className="text-primary">We handle the appointment calls and proxy booking for the recommended hospital.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;
