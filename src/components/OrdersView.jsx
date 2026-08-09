import React from 'react';
import { ClipboardList, CheckCircle } from 'lucide-react';

export default function OrdersView({ orders }) {
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-black mb-6">Live Track Dispatched Orders</h2>
      {orders.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center shadow-xs">
          <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 font-medium">No history of active orders placed yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div>
                  <span className="text-xs font-bold text-slate-400 block uppercase tracking-wider">Order Reference ID</span>
                  <span className="font-extrabold text-slate-900">{order.id}</span>
                </div>
                <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-bold">
                  <CheckCircle className="w-3.5 h-3.5" /> {order.status}
                </div>
              </div>
              <div className="space-y-2 mb-4">
                {order.items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-slate-600 font-medium">{item.name} <b className="text-slate-400 font-normal">x{item.quantity}</b></span>
                    <span className="font-bold text-slate-800">₦{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-50 pt-4 flex justify-between items-center">
                <span className="text-xs text-slate-400 font-medium">Logged at: {order.date}</span>
                <span className="font-black text-lg text-slate-900">Total Paid: ₦{order.total.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
