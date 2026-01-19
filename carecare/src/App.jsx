import React, { useEffect } from 'react';
import './App.css';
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
    const scriptUrls = [
      '/lib/easing/easing.min.js',
      '/lib/waypoints/waypoints.min.js',
      '/lib/counterup/counterup.min.js',
      '/lib/owlcarousel/owl.carousel.min.js',
      '/lib/tempusdominus/js/moment.min.js',
      '/lib/tempusdominus/js/moment-timezone.min.js',
      '/lib/tempusdominus/js/tempusdominus-bootstrap-4.min.js',
      '/lib/wow/wow.min.js'
    ];

    const loadedScripts = [];

    const loadScript = (url) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = url;
        script.async = false; // Ensure scripts load in order
        script.onload = () => {
          loadedScripts.push(script);
          resolve();
        };
        script.onerror = () => {
          console.error(`Failed to load script: ${url}`);
          reject(new Error(`Failed to load script: ${url}`));
        };
        document.body.appendChild(script);
      });
    };

    const loadScriptsSequentially = async () => {
      try {
        for (const url of scriptUrls) {
          await loadScript(url);
        }

        // After all scripts are loaded, run initialization logic
        if (window.$) {
          // Initiate the wowjs (now loaded dynamically)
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
      } catch (error) {
        console.error('Error loading scripts:', error);
      }
    };

    loadScriptsSequentially();

    return () => {
      // Cleanup: remove dynamically added scripts when component unmounts
      loadedScripts.forEach(script => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      });
    };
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
