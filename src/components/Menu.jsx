import pizzaImg from '../assets/Pizza-bigbite.jpeg'
import beefBurgerImg from '../assets/beef-burger.jpeg'
import kebabImg from '../assets/Keebab.png'

const menuItems = [
  { id: 1, name: 'Grilled Kebab', price: 'GMD 300', img: kebabImg, desc: 'Juicy beef patty with fresh lettuce and tomatoes.' },
  { id: 2, name: 'Cheese Lovers', price: 'GMD 200', img: 'https://images.unsplash.com/photo-1551782450-17144c3a09f7?q=80&w=1000&auto=format&fit=crop', desc: 'Loaded with melted cheddar and American cheese.' },
  { id: 3, name: 'Chicken Burger', price: 'GMD 250', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&auto=format&fit=crop', desc: 'Crispy chicken fillet with creamy mayo.' },
  { id: 4, name: 'Fries Bucket', price: 'GMD 150', img: 'https://images.unsplash.com/photo-1541599188778-cdc73298e8f8?q=80&w=1000&auto=format&fit=crop', desc: 'Golden, crispy, and perfectly salted.' },
  { id: 5, name: 'Cheese Pizza', price: 'GMD 600', img: pizzaImg, desc: 'Hand-tossed crust with rich tomato sauce and melted cheese.' },
  { id: 6, name: 'Beef Burger', price: 'GMD 300', img: beefBurgerImg, desc: 'Thick beef patty with fresh veggies and house sauce.' },
];

const Menu = () => {
  return (
    <section id="menu" className="py-20 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">Our <span className="text-primary">Menu</span></h2>
          <p className="text-lg text-light max-w-2xl mx-auto">Hand-picked favorites made with the freshest ingredients.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map(item => (
            <div key={item.id} className="bg-white rounded-2xl shadow-medium hover:shadow-heavy transition-shadow duration-300 overflow-hidden">
              <img src={item.img} alt={item.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-semibold text-dark">{item.name}</h3>
                  <span className="text-primary font-bold">{item.price}</span>
                </div>
                <p className="text-light mb-4">{item.desc}</p>
                <button className="w-full bg-primary hover:bg-secondary text-white py-3 rounded-full font-semibold transition-all duration-200 transform hover:scale-105">Add to Order</button>
              </div>
            </div>
          ))}
        </div>

        {/* Featured banner */}
        {/* <div className="mt-16 bg-gradient-secondary rounded-3xl p-8 text-center shadow-medium">
          <h3 className="text-2xl md:text-3xl font-bold text-dark mb-2">Combo Deal: Burger + Fries + Drink</h3>
          <p className="text-light mb-4">Treat yourself to the perfect combo at an unbeatable price.</p>
          <button className="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full font-semibold transition-all duration-200">Order Combo - $12.99</button>
        </div> */}
      </div>
    </section>
  );
};

export default Menu;
