
import React from 'react';
import { Globe, Shield, Zap, Heart, Flag, Rocket } from 'lucide-react';

const AboutUsPage = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-16 animate-in fade-in duration-700">
      <div className="text-center space-y-8">
        <div className="w-32 h-32 bg-indigo-600 rounded-[40px] flex items-center justify-center text-white text-6xl font-black shadow-2xl mx-auto transform hover:rotate-6 transition-transform">
          X
        </div>
        <div className="space-y-2">
          <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">X HYPER Loop</h1>
          <p className="text-xl font-bold text-indigo-600 uppercase tracking-[0.3em]">Business OS</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-[50px] shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="p-12 md:p-20 space-y-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white border-l-8 border-indigo-600 pl-6">About Us</h2>
            <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              <p>
                <span className="font-black text-indigo-600">X HYPER Loop</span> is a modern, SaaS platform designed to simplify and automate everyday business operations. Our goal is to help businesses manage orders, invoices, inventory, employees, and analytics from a single, secure dashboard.
              </p>
              <p>
                Built with a focus on speed, security, and ease of use, X HYPER Loop enables startups and growing companies to reduce manual work, gain real-time insights, and scale efficiently—without technical complexity.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-indigo-50 dark:bg-indigo-900/20 p-8 rounded-[32px] border border-indigo-100 dark:border-indigo-800">
               <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center"><Rocket size={20} /></div>
                  <h4 className="font-black text-slate-900 dark:text-white">The Creator</h4>
               </div>
               <div className="space-y-1">
                  <p className="text-lg font-black text-indigo-600">Tejveer Singh</p>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Founder & Developer</p>
                  <div className="flex items-center gap-1.5 mt-3 text-sm font-bold text-slate-600">
                     <span className="w-5 h-3 bg-[#FF9933] rounded-sm"></span>
                     <span className="w-5 h-3 bg-white rounded-sm border border-slate-200"></span>
                     <span className="w-5 h-3 bg-[#138808] rounded-sm"></span>
                     <span className="ml-1">India</span>
                  </div>
               </div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-[32px] border border-slate-100 dark:border-slate-700">
               <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center"><Flag size={20} /></div>
                  <h4 className="font-black text-slate-900 dark:text-white">Continuous Evolution</h4>
               </div>
               <p className="text-sm text-slate-500 font-bold leading-relaxed">
                 X HYPER Loop is continuously evolving to deliver smarter tools, better performance, and reliable support for businesses in a fast-changing digital world.
               </p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center pt-8 border-t border-slate-100">
         <p className="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.5em] mb-4">Enterprise Division</p>
         <p className="text-xs font-black text-slate-400">Powered by X HYPER Loop</p>
      </div>
    </div>
  );
};

export default AboutUsPage;
