import React, { useEffect, useState } from 'react';
import LoginModal from './LoginModal';

const Navbar = () => {
    const [isSticky, setIsSticky] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const openLoginModal = () => {
        setIsLoginModalOpen(true);
    };

    const closeLoginModal = () => {
        setIsLoginModalOpen(false);
    };

    return (
        <>
            <nav 
                className={`navbar navbar-expand-lg bg-white navbar-light sticky-top p-0 wow fadeIn ${isSticky ? 'shadow-sm' : ''}`} 
                data-wow-delay="0.1s"
                style={{ top: isSticky ? '0px' : '-100px' }}
            >
                <a href="index.html" className="navbar-brand d-flex align-items-center px-4 px-lg-5">
                    <h1 className="m-0 text-primary"><i className="far fa-hospital me-3"></i>CareBridge Korea</h1>
                </a>
                <button type="button" className="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarCollapse">
                    <div className="navbar-nav ms-auto p-4 p-lg-0">
                        <a href="#about" className="nav-item nav-link">About</a>
                        <a href="#features" className="nav-item nav-link">Features</a>
                        <a href="#appointment" className="nav-item nav-link">Appointment</a>
                        <a href="#testimonial" className="nav-item nav-link">Testimonial</a>
                        <a href="#" className="nav-item nav-link" onClick={openLoginModal}>Sign In/Sign Up</a>
                    </div>
                    {/*<a href="" className="btn btn-primary rounded-0 py-4 px-lg-5 d-none d-lg-block">Appointment<i className="fa fa-arrow-right ms-3"></i></a>*/}
                </div>
            </nav>
            <LoginModal isOpen={isLoginModalOpen} onClose={closeLoginModal} />
        </>
    );
};

export default Navbar;
