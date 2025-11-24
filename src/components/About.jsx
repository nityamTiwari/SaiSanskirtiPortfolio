import React from 'react';
import { GraduationCap, BookMarked, User, Target } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: GraduationCap, value: '500+', label: 'Students Enrolled' },
    { icon: BookMarked, value: '25+', label: 'Courses Offered' },
    { icon: User, value: '30+', label: 'Expert Teachers' },
    { icon: Target, value: '10+', label: 'Years Experience' }
  ];

  return (
    <section id="about" className="py-10 bg-gradient-to-br from-[#E8D8C4] to-[#C7B7A3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#561C24] mb-4">About Us</h2>
          <div className="w-24 h-1 bg-[#6D2932] mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-white p-8 rounded-lg shadow-xl border-l-4 border-[#561C24]">
            <h3 className="text-2xl font-bold text-[#561C24] mb-4">Our Foundation</h3>
            <p className="text-[#6D2932] leading-relaxed mb-4">
              Saisanskrithi Gurukul is dedicated to preserving and promoting the rich cultural heritage of India while embracing contemporary educational methodologies. We believe in nurturing well-rounded individuals who are rooted in traditional values yet equipped for the modern world.
            </p>
            <p className="text-[#6D2932] leading-relaxed">
              Our institution serves as a bridge between ancient wisdom and modern learning, offering students a unique opportunity to explore timeless knowledge systems while developing critical thinking and creative skills essential for today's challenges.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-[#561C24] to-[#6D2932] text-[#E8D8C4] p-6 rounded-lg text-center hover:scale-105 transition shadow-lg"
                >
                  <Icon className="mx-auto mb-3" size={40} />
                  <h4 className="font-bold text-2xl mb-2">{stat.value}</h4>
                  <p className="text-sm">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
