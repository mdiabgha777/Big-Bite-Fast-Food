import bigbiteLogo from '../assets/bigbite-logo.png';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
            Our <span className="text-primary">Story</span>
          </h2>
          <p className="text-xl text-light max-w-3xl mx-auto">
            Big Bite is a brand new restaurant that opened its doors on August 25th, 2025, 
            bringing fresh flavors and exciting dining experiences to Banjul.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column - Story */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-dark">
                A Fresh Start in Banjul
              </h3>
              <p className="text-lg text-light leading-relaxed">
                Big Bite is the newest addition to Banjul's vibrant food scene, opening 
                on August 25th, 2025. We're excited to bring our passion for delicious, 
                fresh food to the heart of The Gambia's capital city.
              </p>
              <p className="text-lg text-light leading-relaxed">
                Our vision is simple: to serve the most delicious and fresh food that brings 
                smiles to everyone's faces. Every ingredient is carefully selected, every 
                recipe is crafted with care, and every dish is prepared with the same love 
                and attention that we put into our very first burger.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">🌱</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-dark mb-2">Fresh Ingredients</h4>
                  <p className="text-light">We source only the freshest, highest quality ingredients daily.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">❤️</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-dark mb-2">Made with Love</h4>
                  <p className="text-light">Every dish is prepared with passion and care by our expert chefs.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">⚡</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-dark mb-2">Fast Service</h4>
                  <p className="text-light">Quick preparation and delivery without compromising on quality.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">🚚</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-dark mb-2">Free Delivery</h4>
                  <p className="text-light">Complimentary delivery service within Banjul for your convenience.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            <div className="bg-gradient-primary rounded-3xl p-8 shadow-heavy">
              <div className="bg-white rounded-2xl p-6">
                <img 
                  src={bigbiteLogo}
                  alt="Big Bite Logo" 
                  className="w-full h-90 object-cover rounded-xl mb-4"
                />
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 bg-accent rounded-full p-4 shadow-medium animate-bounce">
              <div className="text-2xl">👨‍🍳</div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-secondary rounded-full p-4 shadow-medium animate-bounce delay-1000">
              <div className="text-2xl">🍽️</div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-warm rounded-3xl p-12 text-center">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">New</div>
              <div className="text-lg text-dark font-semibold">Fresh Start</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">25th</div>
              <div className="text-lg text-dark font-semibold">August 2025</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">Banjul</div>
              <div className="text-lg text-dark font-semibold">Prime Location</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">Free</div>
              <div className="text-lg text-dark font-semibold">Local Delivery</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
