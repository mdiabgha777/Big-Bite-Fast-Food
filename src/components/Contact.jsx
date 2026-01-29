import React from "react";
import { FaFacebook } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="text-lg text-light max-w-2xl mx-auto">
            Questions, feedback, or craving something special? We'd love to hear from you!
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">

          {/* Visit Info */}
          <div className="bg-gradient-warm rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-dark mb-4">Visit Us</h3>
            <p className="text-light">Nelson Mandela Street, Banjul</p>
            <p className="text-light">Phone: 7777404 / 6666404 / 3113333</p>
            <p className="text-light mt-2 font-semibold text-primary">
              🚚 Free delivery within Banjul!
            </p>
            <p className="text-light mt-2 text-sm">
              🎉 Newly opened on August 25th, 2025
            </p>
          </div>

          {/* Hours + Social */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="bg-white rounded-2xl shadow-medium p-6">
              <h4 className="text-lg font-semibold text-dark mb-2">Opening Hours</h4>
              <ul className="text-light space-y-1">
                <li>Mon - Thu: 10:00 AM - 10:00 PM</li>
                <li>Fri - Sat: 10:00 AM - 11:00 PM</li>
                <li>Sun: 11:00 AM - 9:00 PM</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-medium p-6">
              <h4 className="text-lg font-semibold text-dark mb-4">Follow Us</h4>
              <div className="flex items-center gap-6 text-primary">
                
                <a
                  href="https://www.tiktok.com/@bigbitebanjul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-secondary transition-colors"
                >
                  <SiTiktok size={22} />
                  <span>TikTok</span>
                </a>

                <a
                  href="https://www.facebook.com/groups/1311923820595608"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-secondary transition-colors"
                >
                  <FaFacebook size={22} />
                  <span>Facebook</span>
                </a>

              </div>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-medium">
            <iframe
              title="Big Bite Location"
              src="https://www.google.com/maps?q=Banjul+The+Gambia&output=embed"
              className="w-full h-64 border-0"
              loading="lazy"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;