import React from 'react';
import { Utensils, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  // Production practice: Automatically pull current calendar year dynamically
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 mt-20 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-12">
        
        {/* Upper Column Structural Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 pb-8 border-b border-slate-800 text-sm">
          
          {/* Column 1: Brand Pitch */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white">
              <div className="bg-amber-500 text-white p-1.5 rounded-lg">
                <Utensils className="w-4 h-4" />
              </div>
              <span className="text-lg font-black tracking-tight">FoodWarrior</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Empowering local street food vendors across Nigerian markets with high-utility, instant digital ordering tools.
            </p>
          </div>

          {/* Column 2: Quick Operational Anchors */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Platform Core</h4>
            <div className="flex flex-col gap-1.5 text-xs">
              <span className="hover:text-amber-500 transition-colors cursor-pointer">Vendor Registry Hub</span>
              <span className="hover:text-amber-500 transition-colors cursor-pointer">Live Order Analytics</span>
              <span className="hover:text-amber-500 transition-colors cursor-pointer">Security Protocols Matrix</span>
            </div>
          </div>

          {/* Column 3: Tech Compliance Metrics */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Compliance Engine</h4>
            <div className="flex items-center gap-2 text-xs bg-slate-800/40 border border-slate-800 p-3 rounded-xl w-fit">
              <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>PERN Stack Secure Guard (JWT / Bcryptjs / Joi)</span>
            </div>
          </div>

        </div>

        {/* Lower Base Copyright Block */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <div>
            &copy; {currentYear} <span className="text-white font-bold">FoodWarrior</span>. All Rights Reserved.
          </div>
          
          {/* Engineering attribution details requested for evaluation */}
          <div className="flex items-center gap-1 bg-slate-800/30 px-3 py-1.5 rounded-full border border-slate-800/50">
            <span>Engineered with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 animate-pulse" />
            <span>by</span>
              <span className="text-amber-500 font-extrabold tracking-wide uppercase">Cyril Ofide</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
