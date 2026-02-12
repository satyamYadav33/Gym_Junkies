import React from 'react';
import { Play, ArrowRight, Flame, Clock, User, Dumbbell } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-dark-900">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('https://photos.fife.usercontent.google.com/pw/AP1GczNblJrKMHhrpIKLqqNBpREo2A6PA4LjygHRNxGYZ_wTRA7l3_zsxX2Y=w1600-h720-s-no-gm?authuser=0')] bg-cover bg-center"></div>
      
      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark-900/95 via-dark-900/80 to-dark-900/40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-900"></div>

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="flex flex-col gap-6 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-2">
                 <div className="h-[1px] w-12 bg-lime-400"></div>
                 <span className="text-lime-400 font-bold tracking-widest uppercase text-sm">Welcome to Gym_Junkies</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white">
                Sculpt <span className="text-outline">Your</span> Body, <br/>
                Elevate <span className="text-outline">Your</span> Spirit
            </h1>

            <p className="text-gray-300 text-lg max-w-lg mx-auto lg:mx-0 font-medium">
                Unleash your potential with state-of-the-art equipment and world-class trainers dedicated to your personal growth.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6 mt-4 justify-center lg:justify-start">
                 <button className="group relative px-8 py-4 bg-lime-400 text-black font-bold rounded-full flex items-center gap-2 hover:bg-lime-300 transition-all">
                    Let's Start
                    <span className="bg-black/10 p-1 rounded-full group-hover:translate-x-1 transition-transform">
                        <ArrowRight size={16} />
                    </span>
                 </button>
                 
                 <div className="flex items-center gap-4">
                     <div className="flex -space-x-3">
                        {[1,2,3].map(i => (
                            <img key={i} src={`https://picsum.photos/50/50?random=${i + 10}`} className="w-10 h-10 rounded-full border-2 border-dark-900" alt="user" />
                        ))}
                     </div>
                     <div>
                         <p className="font-bold text-white text-lg">12k+</p>
                         <p className="text-xs text-gray-400">Happy Spirits</p>
                     </div>
                 </div>
            </div>
        </div>

        {/* Right Content - Abstract Composition */}
        <div className="relative hidden lg:block h-[600px] w-full">
            {/* Central Figure Mockup */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
                <img 
                    src="https://picsum.photos/id/91/600/800" 
                    alt="Bodybuilder" 
                    className="h-full object-cover object-top mask-image-gradient drop-shadow-2xl grayscale contrast-125 brightness-110"
                    style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
                />
            </div>

            {/* Floating Stats Cards */}
            <div className="absolute top-20 left-10 bg-dark-800/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex flex-col items-center animate-bounce duration-[3000ms]">
                <div className="w-10 h-10 bg-lime-400 rounded-full flex items-center justify-center mb-2 text-black">
                    <Clock size={20} />
                </div>
                <span className="text-xs text-gray-400">Hours</span>
                <span className="font-bold text-xl">1.5</span>
            </div>

             <div className="absolute bottom-40 right-10 bg-dark-800/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex flex-col items-center animate-bounce duration-[4000ms]">
                <div className="w-10 h-10 bg-lime-400 rounded-full flex items-center justify-center mb-2 text-black">
                    <User size={20} />
                </div>
                <span className="text-xs text-gray-400">Poses</span>
                <span className="font-bold text-xl">20</span>
            </div>

            <div className="absolute bottom-20 left-20 bg-dark-800/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex flex-col items-center animate-pulse">
                <div className="w-10 h-10 bg-lime-400 rounded-full flex items-center justify-center mb-2 text-black">
                    <Flame size={20} />
                </div>
                <span className="text-xs text-gray-400">Kcal</span>
                <span className="font-bold text-xl">550</span>
            </div>

             <div className="absolute top-40 right-20 bg-dark-800/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex flex-col items-center">
                <div className="w-10 h-10 bg-lime-400 rounded-full flex items-center justify-center mb-2 text-black">
                    <Dumbbell size={20} />
                </div>
                <span className="text-xs text-gray-400">Sets</span>
                <span className="font-bold text-xl">5</span>
            </div>
            
            {/* Big Text Behind */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] font-black text-white/5 whitespace-nowrap z-0 pointer-events-none select-none">
                FITNESS
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;