import bigbiteLogo from '../assets/bigbite-logo.png';
import heroImage from '../assets/HeroImage.png';

const Hero = () => {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-warm overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary rounded-full opacity-10 animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-accent rounded-full opacity-20 animate-bounce delay-500"></div>
        <div className="absolute bottom-1/3 left-1/4 w-24 h-24 bg-primary rounded-full opacity-15 animate-pulse delay-1500"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Logo */}
            <div className="mb-8">
              <img 
                src={bigbiteLogo} 
                alt="Big Bite" 
                className="h-20 w-auto mx-auto lg:mx-0 mb-6"
              />
            </div>
            
            {/* Main Content */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-6 leading-tight">
              Taste the
              <span className="text-primary block">Difference</span>
            </h1>
            
            <p className="text-lg md:text-xl text-light mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Experience the most delicious and fresh ingredients in every bite. 
              From juicy burgers to crispy fries, we serve happiness on every plate.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <button className="bg-primary hover:bg-secondary cursor-pointer text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-heavy">
                Order Now
              </button>
              <button 
                onClick={scrollToMenu}
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                View Menu
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-primary mb-1">500+</div>
                <div className="text-sm text-light">Happy Customers</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-primary mb-1">50+</div>
                <div className="text-sm text-light">Menu Items</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-primary mb-1">24/7</div>
                <div className="text-sm text-light">Fast Delivery</div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Fast Food Image */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main food image */}
              <div className="bg-gradient-primary rounded-3xl p-8 shadow-heavy transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="bg-white rounded-2xl p-6 overflow-hidden">
                  <img 
                    src={heroImage}
                    alt="Delicious Burger" 
                    className="w-full h-80 object-cover rounded-xl"
                  />
                  <div className="mt-4 text-center">
                    <div className="text-lg font-semibold text-dark">Fresh & Delicious</div>
                    <div className="text-sm text-light">Made with love</div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-accent rounded-full p-4 shadow-medium animate-bounce">
                <div className="text-2xl">🍟</div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-secondary rounded-full p-4 shadow-medium animate-bounce delay-1000">
                <div className="text-2xl">🥤</div>
              </div>
              <div className="absolute top-1/2 -right-8 bg-primary rounded-full p-3 shadow-medium animate-pulse delay-700">
                <div className="text-xl">🍔</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;