const Footer = () => {
  const smoothScrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }
  };

  return (
    <footer className="bg-dark shadow-2xl text-neutral-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-xl font-bold mb-3">Big <span className="text-primary">Bite</span></h4>
            <p className="text-neutral-light">Serving happiness with every bite. Fresh, fast, and delicious.</p>
          </div>
          <div>
            <h5 className="font-semibold mb-3">Company</h5>
            <ul className="space-y-2 text-neutral-light">
              <li><button onClick={() => smoothScrollToSection('about')} className="hover:text-primary transition-colors text-left">About</button></li>
              <li><button onClick={() => smoothScrollToSection('menu')} className="hover:text-primary transition-colors text-left">Menu</button></li>
              <li><button onClick={() => smoothScrollToSection('contact')} className="hover:text-primary transition-colors text-left">Contact</button></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-3">Support</h5>
            <ul className="space-y-2 text-neutral-light">
              <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-3">Connect</h5>
            <div className="flex items-center gap-4 text-neutral-light">
              <a href="#" className="hover:text-primary transition-colors">🐦</a>
              <a href="#" className="hover:text-primary transition-colors">📸</a>
              <a href="#" className="hover:text-primary transition-colors">👍</a>
            </div>
          </div>
        </div>
        <div className="border-t border-neutral-medium/30 pt-6 text-center text-neutral-light">
          <p>&copy; {new Date().getFullYear()} Big Bite. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;