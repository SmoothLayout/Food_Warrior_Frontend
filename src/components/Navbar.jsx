import React from 'react';
import { Utensils, ShoppingBag, ClipboardList, LogIn, UserCheck } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, cartCount, ordersCount, user, onLogOut, onOpenAuth }) {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('menu')}>
          <div className="bg-amber-500 text-white p-2 rounded-xl shadow-md shadow-amber-500/20">
            <Utensils className="w-6 h-6" />
          </div>
          <span className="text-xl font-black tracking-tight bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            FoodWarrior
          </span>
        </div>

        {/* Navigation Core and Auth Buttons */}
        <div className="flex items-center gap-1 sm:gap-4">
          <button 
            onClick={() => setActiveTab('menu')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl transition-all font-medium text-sm ${activeTab === 'menu' ? 'bg-amber-50 text-amber-600' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <Utensils className="w-4 h-4" /> <span className="hidden sm:inline">Menu</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('cart')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl transition-all font-medium text-sm relative ${activeTab === 'cart' ? 'bg-amber-50 text-amber-600' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <ShoppingBag className="w-4 h-4" /> 
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>

          <button 
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl transition-all font-medium text-sm ${activeTab === 'orders' ? 'bg-amber-50 text-amber-600' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <ClipboardList className="w-4 h-4" /> 
            <span className="hidden sm:inline">Orders</span>
            {ordersCount > 0 && (
              <span className="ml-1 bg-slate-200 text-slate-800 text-xs px-2 py-0.5 rounded-full">
                {ordersCount}
              </span>
            )}
          </button>

          {/* Conditional Auth Button Profile Matrix */}
          {user ? (
            <div className="flex items-center gap-2 border-l border-slate-200 pl-2 sm:pl-4">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-xs font-bold text-slate-800 max-w-[100px] truncate">{user.name}</span>
                <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">Vendor Account</span>
              </div>
              <button 
                onClick={onLogOut}
                className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                title="Sign Out"
              >
                <LogIn className="w-4 h-4 rotate-180" />
              </button>
            </div>
          ) : (
            <button 
              onClick={onOpenAuth}
              className="ml-2 bg-slate-900 hover:bg-amber-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" /> <span>Login</span>
            </button>
          )}

        </div>
      </div>
    </nav>
  );
}
