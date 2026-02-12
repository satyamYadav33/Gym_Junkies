import React from 'react';

const trainers = [
    { name: "Blake Hunter", img: "https://picsum.photos/id/1005/400/600" },
    { name: "Liam Crossfit", img: "https://picsum.photos/id/1027/400/600" },
    { name: "Logan Torque", img: "https://picsum.photos/id/1012/400/600" },
];

const Trainers: React.FC = () => {
  return (
    <section className="py-24 bg-dark-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white">
                Your Fitness <span className="text-lime-400">Goals, Their Expertise</span>
            </h2>
            <p className="text-gray-400 mt-4">Our team of certified trainers brings unparalleled expertise.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {trainers.map((trainer, idx) => (
                <div key={idx} className="relative group">
                    {/* Glowing Background */}
                    <div className="absolute inset-x-4 bottom-0 h-3/4 bg-lime-400/5 rounded-t-full group-hover:bg-lime-400/20 transition-all blur-xl"></div>
                    
                    {/* Image */}
                    <div className="relative z-10 overflow-hidden rounded-b-3xl">
                        <img 
                            src={trainer.img} 
                            alt={trainer.name} 
                            className="w-full h-[400px] object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500 mask-image-gradient"
                             style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
                        />
                    </div>
                    
                    <div className="text-center mt-[-20px] relative z-20">
                        <h3 className="text-xl font-bold text-lime-400 uppercase tracking-wider">{trainer.name}</h3>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;