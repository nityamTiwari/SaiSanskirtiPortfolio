import React from 'react';
import { User } from 'lucide-react';

const Author = () => {
  return (
    <section id="author" className="py-20 bg-gradient-to-br from-[#E8D8C4] to-[#C7B7A3]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#561C24] mb-4">
            About the Founder
          </h2>
          <div className="w-24 h-1 bg-[#6D2932] mx-auto"></div>
        </div>
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden border-t-4 border-[#561C24]">
          <div className="md:flex">
            <div className="md:w-1/3 bg-gradient-to-br from-[#561C24] to-[#6D2932] flex items-center justify-center p-8">
              <div className="w-48 h-48 rounded-full bg-[#C7B7A3] flex items-center justify-center border-4 border-[#E8D8C4]">
                <User size={96} className="text-[#561C24]" />
              </div>
            </div>
            <div className="md:w-2/3 p-10 bg-gradient-to-br from-white to-[#E8D8C4]">
              <h3 className="text-3xl font-bold text-[#561C24] mb-4">Dr. Sai Sanskrithi</h3>
              <p className="text-[#6D2932] font-semibold mb-6">Founder & Chief Educator</p>
              <p className="text-[#561C24] leading-relaxed mb-4">
                With over two decades of experience in Sanskrit education and Vedic studies, Dr. Sai Sanskrithi has dedicated his life to making ancient knowledge accessible to modern learners. Her innovative teaching methodologies have inspired thousands of students worldwide.
              </p>
              <p className="text-[#6D2932] leading-relaxed mb-4">
                A scholar of both traditional and contemporary education systems, he holds advanced degrees in Sanskrit Literature, Philosophy, and Education. Her vision of "Education Beyond Boundaries" has shaped the core philosophy of Saisanskrithi Gurukul.
              </p>
              <p className="text-[#561C24] leading-relaxed">
                Dr. Sai Sanskrithi believes that true education must nurture not just the intellect, but also the heart and spirit, creating individuals who are balanced, compassionate, and capable of contributing meaningfully to society.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Author;