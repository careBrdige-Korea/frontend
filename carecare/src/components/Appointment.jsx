import React from 'react';

const Appointment = () => {
    return (
        <div id="appointment" className="container-xxl py-5">
            <div className="container">
                <div className="row g-5">
                    <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
                        <p className="d-inline-block border rounded-pill py-1 px-4">Appointment</p>
                        <h1 className="mb-0">Send me your personal suggestions</h1>
                    </div>
                    <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
                        <div className="bg-light rounded d-flex align-items-center p-5">
                            <div className="d-flex flex-shrink-0 align-items-center justify-content-center rounded-circle bg-white" style={{ width: '55px', height: '55px' }}>
                                <i className="fa fa-envelope-open text-primary"></i>
                            </div>
                            <div className="ms-4">
                                <p className="mb-2">Mail Us Now</p>
                                <h5 className="mb-0"><a href="mailto:koo1004kh@gmail.com">koo1004kh@gmail.com</a></h5>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Appointment;
