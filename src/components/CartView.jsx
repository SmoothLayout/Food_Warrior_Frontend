import React from 'react';
import { ShoppingBag, Minus, Plus, Trash2 } from 'lucide-react';

export default function CartView({ cart, updateQuantity, removeFromCart, calculateTotal, placeOrder, setActiveTab }) {
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-black mb-6">Your Selected Orders</h2>
      {cart.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center shadow-xs">
          <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 font-medium">Your food tray is completely empty.</p>
          <button onClick={() => setActiveTab('menu')} className="mt-4 bg-amber-500 text-white font-semibold text-sm px-6 py-2.5 rounded-xl hover:bg-amber-600 transition-colors shadow-md shadow-amber-500/10 cursor-pointer">
            Explore Menu
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-4 first:pt-0 last:pb-0 border-b border-slate-100 last:border-none">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-2xl" />
                  <div>
                    <h4 className="font-bold text-slate-900">{item.name}</h4>
                    <p className="text-sm text-slate-500 font-semibold mt-0.5">₦{item.price.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-slate-100 rounded-xl p-1">
                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1.5 hover:bg-white rounded-lg text-slate-600 transition-colors cursor-pointer"><Minus className="w-3 h-3" /></button>
                    <span className="px-3 text-sm font-bold text-slate-800">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1.5 hover:bg-white rounded-lg text-slate-600 transition-colors cursor-pointer"><Plus className="w-3 h-3" /></button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-rose-500 p-2 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs">
            <div className="flex justify-between items-center mb-6">
              <span className="text-slate-500 font-medium">Subtotal Amount</span>
              <span className="text-2xl font-black text-slate-900">₦{calculateTotal().toLocaleString()}</span>
            </div>
            <button 
              onClick={placeOrder}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 rounded-2xl transition-all shadow-md shadow-orange-500/20 text-center tracking-wide cursor-pointer"
            >
              Confirm & Send Order to Vendor
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
