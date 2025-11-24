import React from 'react';
import { Target, BookOpen } from 'lucide-react';

const Vision = () => {
  return (
    <section id="vision" className="py-20 bg-gradient-to-br from-[#C7B7A3] via-[#E8D8C4] to-[#C7B7A3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#561C24] mb-4">
            Vision & Mission
          </h2>
          <div className="w-24 h-1 bg-[#6D2932] mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-[#561C24] to-[#6D2932] text-[#E8D8C4] p-10 rounded-lg shadow-xl transform hover:scale-105 transition border-b-4 border-[#C7B7A3]">
            <Target className="mb-6" size={48} />
            <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
            <p className="text-lg leading-relaxed">
              To create a global community of learners who are deeply rooted in cultural wisdom while being equipped with modern knowledge and skills. We envision a world where traditional values and contemporary education coexist harmoniously, fostering holistic development and enlightened citizenship.
            </p>
          </div>
          <div className="bg-gradient-to-br from-[#6D2932] to-[#561C24] text-[#E8D8C4] p-10 rounded-lg shadow-xl transform hover:scale-105 transition border-b-4 border-[#E8D8C4]">
            <BookOpen className="mb-6" size={48} />
            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
            <p className="text-lg leading-relaxed">
              To provide exceptional educational experiences that integrate ancient wisdom with modern pedagogy. We are committed to nurturing intellectual curiosity, moral character, and spiritual awareness in our students, preparing them to become compassionate leaders and responsible global citizens.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
