const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">Get in <span className="text-primary">Touch</span></h2>
          <p className="text-lg text-light max-w-2xl mx-auto">Questions, feedback, or craving something special? We'd love to hear from you!</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-gradient-warm rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-dark mb-4">Visit Us</h3>
              <p className="text-light">Nelson Mandela Street, Banjul</p>
              <p className="text-light">Phone: 7777404 / 6666404 / 3113333</p>
              <p className="text-light">Email: hello@bigbite.com</p>
              <p className="text-light mt-2 font-semibold text-primary">🚚 Free delivery within Banjul!</p>
              <p className="text-light mt-2 text-sm">🎉 Newly opened on August 25th, 2025</p>
            </div>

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
                <h4 className="text-lg font-semibold text-dark mb-2">Follow Us</h4>
                <div className="flex items-center gap-4 text-primary">
                  <a href="#" className="hover:text-secondary transition-colors">🐦 Twitter</a>
                  <a href="#" className="hover:text-secondary transition-colors">📸 Instagram</a>
                  <a href="#" className="hover:text-secondary transition-colors">👍 Facebook</a>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-medium">
              <iframe 
                title="Big Bite Location"
                src="https://www.google.com/maps?q=Banjul+The+Gambia&output=embed"
                className="w-full h-64 border-0"
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
