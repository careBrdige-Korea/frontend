import React from 'react';

const Testimonial = () => {
    return (
        <div id="testimonial" className="container-xxl py-5">
            <div className="container">
                <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: '600px' }}>
                    <h1>What Our Patients Say!</h1>
                </div>
                <div className="owl-carousel testimonial-carousel wow fadeInUp" data-wow-delay="0.1s">
                    <div className="testimonial-item text-center">
                        <img className="img-fluid bg-light rounded-circle p-2 mx-auto mb-4" src="/img/testimonial-1.jpg" style={{ width: '100px', height: '100px' }} alt="Patient" />
                        <div className="testimonial-text rounded text-center p-4">
                            <p>"The consultation was amazing! I just gave my name at the hospital, and everything was taken care of for me. So easy and stress-free!"</p>
                            <h5 className="mb-1">Emily</h5>
                            <span className="fst-italic">Patient</span>
                        </div>
                    </div>
                    <div className="testimonial-item text-center">
                        <img className="img-fluid bg-light rounded-circle p-2 mx-auto mb-4" src="/img/testimonial-2.jpg" style={{ width: '100px', height: '100px' }} alt="Patient" />
                        <div className="testimonial-text rounded text-center p-4">
                            <p>"It was such a convenient and quick service! At first, I was worried about what to do, but everything went smoothly. Thanks to you, going to the hospital was much easier."</p>
                            <h5 className="mb-1">James</h5>
                            <span className="fst-italic">Patient</span>
                        </div>
                    </div>
                    <div className="testimonial-item text-center">
                        <img className="img-fluid bg-light rounded-circle p-2 mx-auto mb-4" src="/img/testimonial-3.jpg" style={{ width: '100px', height: '100px' }} alt="Patient" />
                        <div className="testimonial-text rounded text-center p-4">
                            <p>"The friendly consultation really eased my worries. You provided all the information from hospital booking to what I needed to bring, so I could focus on the consultation without any concerns."</p>
                            <h5 className="mb-1">Michael</h5>
                            <span className="fst-italic">Patient</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Testimonial;
