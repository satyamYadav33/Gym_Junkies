import React from 'react';
import { Apple, Trophy, LineChart, Crown, Users, Zap } from 'lucide-react';

const features = [
    { icon: <Apple size={20} />, text: "Nutrition Guidance" },
    { icon: <Trophy size={20} />, text: "Expert Trainers" },
    { icon: <LineChart size={20} />, text: "Progress Tracking" },
    { icon: <Crown size={20} />, text: "Premium Membership" },
    { icon: <Users size={20} />, text: "Community Support" },
    { icon: <Zap size={20} />, text: "Next-Level Fitness Spaces" },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-dark-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Inspired to <span className="text-lime-400">Inspire Your Best Self</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
                We're your partner in achieving a healthier, stronger, and more confident you.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-dark-900 rounded-[3rem] p-8 md:p-12 relative overflow-hidden border border-white/5">
            {/* Left Features List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                {features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors cursor-default group">
                        <div className="w-12 h-12 rounded-full bg-lime-400/10 text-lime-400 flex items-center justify-center group-hover:bg-lime-400 group-hover:text-black transition-all">
                            {feature.icon}
                        </div>
                        <span className="font-bold text-lg text-white">{feature.text}</span>
                    </div>
                ))}
            </div>

            {/* Right Image */}
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-lime-400/20 mix-blend-color z-10"></div>
                <img 
                    src="https://picsum.photos/id/342/800/800" 
                    alt="Inspiration" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
            </div>
        </div>
      </div>
    </section>
  );
};

export default Features;