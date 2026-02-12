import React from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-dark-800 relative overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        
        {/* Left Image Visual */}
        <div className="relative">
            <img 
                src="https://picsum.photos/id/823/600/800" 
                alt="Success Story" 
                className="rounded-3xl grayscale object-cover h-[500px] w-full lg:w-3/4"
            />
            {/* Overlapping Quote Card */}
            <div className="absolute -bottom-10 right-0 lg:-right-10 bg-dark-900/90 backdrop-blur-md p-8 rounded-2xl border border-white/10 max-w-md shadow-2xl">
                 <p className="text-gray-300 italic mb-6">"I love the variety of workouts on Gym_Junkies. Whether it's HIIT, Yoga, or Strength Training, there's always something new to try. The progress tracking tools keep me motivated!"</p>
                 <div className="flex justify-between items-end">
                     <div>
                         <h4 className="font-bold text-white text-lg">- James T.</h4>
                         <p className="text-xs text-gray-500">LA, USA</p>
                     </div>
                     <div className="flex text-lime-400">
                         {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                     </div>
                 </div>
            </div>
        </div>

        {/* Right Content */}
        <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
                Your Success <br />
                <span className="text-lime-400">Stories, Our Inspiration</span>
            </h2>
            <p className="text-gray-400 mb-12">
                See how our customers have achieved their goals and let their journeys inspire yours!
            </p>

            <div className="flex gap-4">
                <button className="p-4 rounded-full border border-white/10 hover:bg-lime-400 hover:text-black transition-colors text-white">
                    <ChevronLeft />
                </button>
                <button className="p-4 rounded-full border border-white/10 hover:bg-lime-400 hover:text-black transition-colors text-white">
                    <ChevronRight />
                </button>
            </div>
            
            <div className="mt-12 flex gap-4 overflow-hidden opacity-50">
                 <img src="https://picsum.photos/id/338/100/100" className="rounded-xl grayscale" alt="thumb" />
                 <img src="https://picsum.photos/id/339/100/100" className="rounded-xl grayscale" alt="thumb" />
                 <img src="https://picsum.photos/id/340/100/100" className="rounded-xl grayscale" alt="thumb" />
            </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;