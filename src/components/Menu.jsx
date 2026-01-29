import React from "react";
import menuItems from "../Data/menu"; // adjust path if needed

const Menu = () => {
  return (
    <section id="menu" className="py-20 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            Our <span className="text-primary">Menu</span>
          </h2>
          <p className="text-lg text-light max-w-2xl mx-auto">
            Hand-picked favorites made with the freshest ingredients.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-medium hover:shadow-heavy transition duration-300 overflow-hidden"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-50 object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-dark">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Menu;
