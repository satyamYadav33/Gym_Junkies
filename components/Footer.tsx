import React from 'react';
import { Facebook, Linkedin, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 pt-32 pb-12 relative">
      {/* Floating CTA Banner */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-[80%] bg-lime-400 rounded-[3rem] p-12 text-center shadow-[0_20px_50px_rgba(163,230,53,0.3)]">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-4">Connect Engage Transform</h2>
          <p className="text-black/70 mb-8 max-w-xl mx-auto font-medium">Join a vibrant community for fuel motivation, engagement drives progress, and transformation.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input type="email" placeholder="Enter your email" className="px-6 py-3 rounded-full bg-white border-none outline-none text-black flex-grow" />
              <button className="px-8 py-3 bg-black text-white font-bold rounded-full hover:bg-dark-800 transition-colors">Join Now</button>
          </div>
      </div>

      <div className="container mx-auto px-6 mt-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12">
               <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 bg-lime-400 rounded-sm flex items-center justify-center">
                            <span className="text-black font-bold text-lg">G</span>
                        </div>
                        <span className="text-2xl font-bold tracking-tighter text-white">
                            Fit<span className="text-lime-400">Usion</span>
                        </span>
                    </div>
                    <p className="text-gray-400 text-sm">Your go-to for personalized workouts, meal plans, and expert fitness advice.</p>
               </div>

               <div className="col-span-1 md:col-span-2 flex justify-around">
                   <div>
                       <h4 className="text-white font-bold mb-6">Follow Us On</h4>
                       <div className="flex gap-4">
                           <a href="#" className="p-2 bg-white rounded-lg hover:bg-lime-400 transition-colors"><Facebook size={20} className="text-black"/></a>
                           <a href="#" className="p-2 bg-white rounded-lg hover:bg-lime-400 transition-colors"><Linkedin size={20} className="text-black"/></a>
                           <a href="#" className="p-2 bg-white rounded-lg hover:bg-lime-400 transition-colors"><Instagram size={20} className="text-black"/></a>
                           <a href="#" className="p-2 bg-white rounded-lg hover:bg-lime-400 transition-colors"><Twitter size={20} className="text-black"/></a>
                       </div>
                       <div className="mt-8 flex gap-6 text-sm text-gray-400 font-medium">
                           <a href="#home" className="hover:text-lime-400">Home</a>
                           <a href="#about" className="hover:text-lime-400">About</a>
                           <a href="#features" className="hover:text-lime-400">Features</a>
                           <a href="#service" className="hover:text-lime-400">Service</a>
                           <a href="#exercise" className="hover:text-lime-400">Exercise</a>
                       </div>
                   </div>
               </div>

               <div className="col-span-1 md:col-span-1 text-right">
                   <h4 className="text-white font-bold mb-6">Contact</h4>
                   <p className="text-gray-400 text-sm mb-2">Monday - Sunday</p>
                   <p className="text-gray-400 text-sm mb-2">8:00 AM - 5:00 PM</p>
                   <p className="text-gray-400 text-sm mt-4">Email: fitfusion@gmail.com</p>
               </div>
          </div>
          <div className="text-center pt-8 text-gray-600 text-xs">
              © 2024 Gym_Junkies. All rights reserved.
          </div>
      </div>
    </footer>
  );
};

export default Footer;