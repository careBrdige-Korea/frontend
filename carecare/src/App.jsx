import React, { useEffect } from 'react';
import Spinner from './components/Spinner';
import Navbar from './components/Navbar';
import Header from './components/Header';
import About from './components/About';
import Feature from './components/Feature';
import Appointment from './components/Appointment';
import Testimonial from './components/Testimonial';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ChannelIO from './components/ChannelIO';

function App() {
  useEffect(() => {
    // Re-initialize legacy scripts
    if (window.$) {
      // Initiate the wowjs
      if (window.WOW) {
        new window.WOW().init();
      }

      // Facts counter
      if (window.$.fn.counterUp) {
        window.$('[data-toggle="counter-up"]').counterUp({
            delay: 10,
            time: 2000
        });
      }

      // Header carousel
      if (window.$.fn.owlCarousel) {
        window.$(".header-carousel").owlCarousel({
            autoplay: false,
            animateOut: 'fadeOutLeft',
            items: 1,
            dots: true,
            loop: true,
            nav : true,
            navText : [
                '<i class="bi bi-chevron-left"></i>',
                '<i class="bi bi-chevron-right"></i>'
            ]
        });

        // Testimonials carousel
        window.$(".testimonial-carousel").owlCarousel({
            autoplay: false,
            smartSpeed: 1000,
            center: true,
            dots: false,
            loop: true,
            nav : true,
            navText : [
                '<i class="bi bi-arrow-left"></i>',
                '<i class="bi bi-arrow-right"></i>'
            ],
            responsive: {
                0:{
                    items:1
                },
                768:{
                    items:2
                }
            }
        });
      }
    }
  }, []); // Empty dependency array ensures this runs only once after mount

  return (
    <>
      <Spinner />
      <Navbar />
      <Header />
      <About />
      <Feature />
      <Appointment />
      <Testimonial />
      <Footer />
      <BackToTop />
      <ChannelIO />
    </>
  );
}

export default App;
