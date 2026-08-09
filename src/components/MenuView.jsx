import React from 'react';
import { Plus } from 'lucide-react';
import { NIGERIAN_MENU } from '../data';

export default function MenuView({ addToCart }) {
  return (
    <div className="w-full">
      {/* Premium Header Profile Layout */}
      <div className="mb-10 text-left">
        <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full">
          FoodWarrior Vendor Market
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
          Local Vendor Market
        </h1>
        <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-xl leading-relaxed">
          Empowering neighborhood kitchens with instant, production-ready digital ordering tools.
        </p>
      </div>
      
      {/* Structural Cards Matrix Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 w-full">
        {NIGERIAN_MENU.map((dish) => (
          <div 
            key={dish.id} 
            className="bg-white rounded-3xl border border-slate-100 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
          >
            {/* Aspect Ratio Cropped Image Frame */}
            <div className="w-full aspect-[4/3] bg-slate-100 relative overflow-hidden block">
              <img 
                src={dish.image} 
                alt={dish.name} 
                className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Category Tag overlay */}
              <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1.5 rounded-full text-slate-800 shadow-xs">
                {dish.category}
              </span>
            </div>

            {/* Menu Information Block */}
            <div className="p-6 flex flex-col flex-1 justify-between bg-white">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                  {dish.name}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                  {dish.description}
                </p>
              </div>
              
              {/* Pricing Metric Matrix Footer */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Price per Plate</span>
                  <span className="text-2xl font-black text-slate-900">
                    ₦{dish.price.toLocaleString()}
                  </span>
                </div>
                <button 
                  onClick={() => addToCart(dish)}
                  className="bg-slate-900 hover:bg-amber-500 hover:scale-105 active:scale-95 text-white p-3 rounded-2xl transition-all duration-200 flex items-center justify-center shadow-md cursor-pointer"
                >
                  <Plus className="w-5 h-5 stroke-[2.5]" />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
