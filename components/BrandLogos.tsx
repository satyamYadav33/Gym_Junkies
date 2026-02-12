import React from 'react';

const BrandLogos: React.FC = () => {
    // Just placeholders with text for simplicity as SVG logos are large code blocks
    const brands = ["UNDER ARMOUR", "REEBOK", "ADIDAS", "PUMA", "THE NORTH FACE", "NIKE"];

    return (
        <section className="bg-dark-900 py-10 border-b border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-wrap justify-between items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500 gap-8">
                     {brands.map((brand, idx) => (
                         <div key={idx} className="text-xl md:text-2xl font-black text-white italic tracking-tighter hover:text-lime-400 cursor-pointer transition-colors">
                             {brand}
                         </div>
                     ))}
                </div>
            </div>
        </section>
    );
};

export default BrandLogos;