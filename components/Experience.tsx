import React from 'react';
import { Activity, Footprints } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section className="py-24 bg-dark-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <p className="text-lime-400 font-bold uppercase tracking-widest mb-2">Experience</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
                Fitness Like <span className="text-lime-400">Never Before</span>
            </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="bg-dark-900 rounded-[3rem] p-8 md:p-12 relative overflow-hidden group min-h-[400px] flex items-center">
                 <div className="absolute inset-0 bg-[url('https://picsum.photos/id/999/800/800')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity grayscale"></div>
                 <div className="relative z-10 w-full">
                     <h3 className="text-2xl font-bold text-lime-400 mb-4">Endurance Evolution</h3>
                     <p className="text-gray-300 mb-8 max-w-sm">Boost your stamina and resilience with tailored cardio and endurance workouts designed to keep you moving stronger for longer.</p>
                     <button className="px-6 py-2 bg-lime-400 text-black font-bold rounded-full hover:bg-white transition-colors">Read More</button>
                 </div>
                 
                 {/* Floating Widget */}
                 <div className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/5 animate-pulse">
                     <Activity className="text-lime-400 mb-2" />
                     <span className="text-2xl font-bold text-white">95</span>
                     <span className="text-xs text-gray-400 block">BPM</span>
                 </div>
            </div>

            {/* Card 2 */}
            <div className="bg-dark-900 rounded-[3rem] p-8 md:p-12 relative overflow-hidden group min-h-[400px] flex items-center">
                 <div className="absolute inset-0 bg-[url('https://picsum.photos/id/998/800/800')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity grayscale"></div>
                 <div className="relative z-10 w-full ml-auto text-right flex flex-col items-end">
                     <h3 className="text-2xl font-bold text-white mb-4">Speed Surge</h3>
                     <p className="text-gray-300 mb-8 max-w-sm">Boost your agility and explosiveness with high-intensity sprint and movement drills. Speed surge is designed to take your performance next level.</p>
                     <button className="px-6 py-2 bg-lime-400 text-black font-bold rounded-full hover:bg-white transition-colors">Read More</button>
                 </div>

                 {/* Floating Widget */}
                 <div className="absolute bottom-8 left-8 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/5">
                     <Footprints className="text-lime-400 mb-2" />
                     <span className="text-2xl font-bold text-white">1024</span>
                     <span className="text-xs text-gray-400 block">Steps</span>
                 </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;