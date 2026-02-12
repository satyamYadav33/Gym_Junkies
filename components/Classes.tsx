import React from 'react';

const classes = [
    { title: "Barbell Basics", img: "https://picsum.photos/id/201/400/400" },
    { title: "Kettlebell Masterclass", img: "https://picsum.photos/id/73/400/400" },
    { title: "Cardio Power Boost", img: "https://picsum.photos/id/88/400/400" },
    { title: "Hypertrophy", img: "https://picsum.photos/id/146/400/400" },
    { title: "Rope Climbing", img: "https://picsum.photos/id/249/400/400" },
    { title: "TRX Suspension", img: "https://picsum.photos/id/338/400/400" },
];

const Classes: React.FC = () => {
  return (
    <section id="exercise" className="py-24 bg-dark-900 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Train Smarter <br/>
                <span className="text-lime-400">Unleash Your Potential</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
                Unlock your full potential with our expertly designed courses.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {classes.map((cls, idx) => (
                <div key={idx} className="group relative rounded-3xl overflow-hidden bg-dark-800 border border-white/5">
                    {/* Image Mask/Shape */}
                    <div className="h-64 overflow-hidden relative clip-slant">
                        <img 
                            src={cls.img} 
                            alt={cls.title} 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500" 
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all"></div>
                    </div>
                    
                    <div className="p-6 text-center">
                        <h3 className="text-xl font-bold text-lime-400 group-hover:text-white transition-colors">{cls.title}</h3>
                    </div>

                    {/* Decorative Corner */}
                    <div className="absolute top-4 right-4 w-2 h-2 bg-lime-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Classes;