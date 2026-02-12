import React from 'react';
import { HeartPulse, BicepsFlexed, Flame, Timer } from 'lucide-react';

const services = [
    { icon: <HeartPulse />, title: "Cardio Training", desc: "Boost endurance and heart health with high-energy cardio sessions." },
    { icon: <BicepsFlexed />, title: "Strength Build", desc: "Develop power and resilience through expert-guided strength training." },
    { icon: <Flame />, title: "Fat Loss", desc: "Shed unwanted fat with dynamic workout routines and fat-burning strategies." },
    { icon: <Timer />, title: "HIIT Workouts", desc: "Maximize calorie burn and improve fitness with short, intense intervals." },
];

const Services: React.FC = () => {
  return (
    <section id="service" className="py-24 bg-dark-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Discover <br/>
                <span className="text-lime-400">What Sets Us Apart</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
                We deliver a fitness experience that's truly one-of-a-kind.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
                <div key={idx} className="bg-dark-800 p-8 rounded-3xl border border-white/5 hover:border-lime-400/50 hover:shadow-[0_0_30px_rgba(163,230,53,0.1)] transition-all group">
                    <div className="w-14 h-14 bg-dark-700 rounded-full flex items-center justify-center text-white mb-6 group-hover:bg-lime-400 group-hover:text-black transition-colors">
                        {service.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">{service.desc}</p>
                    <button className="px-6 py-2 rounded-full bg-lime-400 text-black text-sm font-bold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        See Plan
                    </button>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Services;