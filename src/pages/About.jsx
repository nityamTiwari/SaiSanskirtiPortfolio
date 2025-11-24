import React, { useState, useRef } from 'react';
import { Award, Users, BookOpen, Globe, ChevronRight, Heart, ChevronLeft } from 'lucide-react';

const About = () => {
    const [hoveredCard, setHoveredCard] = useState(null);
    const pressScrollRef = useRef(null);
    const awardsScrollRef = useRef(null);
    const communityScrollRef = useRef(null);

    const scrollCarousel = (ref, direction) => {
        if (ref.current) {
            const scrollAmount = 400;
            if (direction === 'left') {
                ref.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    const achievements = [
        {
            icon: <Award size={32} />,
            title: "15+ Awards",
            description: "Excellence in Education & Innovation",
            color: "from-[#C7B7A3] to-[#E8D8C4]"
        },
        {
            icon: <Users size={32} />,
            title: "500+ Students",
            description: "Transforming lives daily",
            color: "from-[#E8D8C4] to-[#C7B7A3]"
        },
        {
            icon: <BookOpen size={32} />,
            title: "Ancient Wisdom",
            description: "Blended with Modern Education",
            color: "from-[#C7B7A3] to-[#E8D8C4]"
        },
        {
            icon: <Globe size={32} />,
            title: "Global Reach",
            description: "Connecting cultures through learning",
            color: "from-[#E8D8C4] to-[#C7B7A3]"
        }
    ];

    const pressItems = [
        { img: "/paper/paper1.jpg", title: "" },
        { img: "/paper/paper2.jpg", title: "" },
        { img: "/paper/paper3.jpg", title: "" },
        { img: "/paper/paper4.jpg", title: "" },
        { img: "/paper/paper17.jpg", title: "" },
        { img: "/paper/paper8.jpg", title: "" },
        { img: "/paper/paper9.jpg", title: "" },
        { img: "/paper/paper10.jpg", title: "" },
        { img: "/paper/paper12.jpg", title: "" },
        { img: "/paper/paper5.jpg", title: "" },
        { img: "/paper/paper6.jpg", title: "" },
        { img: "/paper/paper7.jpg", title: "" },
        { img: "/paper/paper13.jpg", title: "" },
        { img: "/paper/paper14.jpg", title: "" },
        { img: "/paper/paper16.jpg", title: "" },
        { img: "/paper/paper18.jpg", title: "" },
        { img: "/paper/paper11.jpg", title: "" },
        { img: "/paper/paper15.jpg", title: "" },
    ];

    const awardItems = [
        { img: "/award/award2.jpg", title: "" },
        { img: "/award/award3.jpg", title: "" },
        { img: "/award/award13.jpg", title: "" },
        { img: "/award/award5.jpg", title: "" },
        { img: "/award/award6.jpg", title: "" },
        { img: "/award/award7.jpg", title: "" },
        { img: "/award/award16.jpg", title: "" },
        { img: "/award/award17.jpg", title: "" },
        { img: "/award/award18.jpg", title: "" },
        { img: "/award/award4.jpg", title: "" },
        { img: "/award/award8.jpg", title: "" },
        { img: "/award/award9.jpg", title: "" },
        { img: "/award/award10.jpg", title: "" },
        { img: "/award/award11.jpg", title: "" },
        { img: "/award/award12.jpg", title: "" },
        { img: "/award/award14.jpg", title: "" },
        { img: "/award/award15.jpg", title: "" },
        { img: "/award/award19.jpg", title: "" },
        { img: "/award/award20.jpg", title: "" },
        { img: "/award/award21.jpg", title: "" },
        { img: "/award/award23.jpg", title: "" },
        { img: "/award/award24.jpg", title: "" },
        { img: "/award/award25.jpg", title: "" },
        { img: "/award/award26.jpg", title: "" },
        { img: "/award/award22.jpg", title: "" },
    ];

    const communityItems = [
        { img: "/person/award1.jpg", title: "With former Governer of Tamil Nadu- bhishma naren Singh ji" },
        { img: "/person/person1.jpg", title: "With Professor Philip kotler sir- Guru of Marketing" },
        { img: "/person/person2.jpg", title: "With Al Ries and Laura Ries- Gurus of Advertising" },
        { img: "/person/person3.jpg", title: "With Dr.Jagdish Sheth and Dr.Milton kotler" },
        { img: "/person/person5.jpg", title: "With Dr.Parasuraman sir- created the SERQUAL model of service marketing" },
        { img: "/person/person6.jpg", title: "With Dr Dipak C Jain a renound marketing professor" },
    ];

    const renderGallery = (items, scrollRef, badgeText) => (
        <div className="relative group">
            <div
                ref={scrollRef}
                className="flex gap-6 overflow-x-auto scroll-smooth pb-8 no-scrollbar px-2"
            >
                {items.map((item, idx) => {
                    return (
                        <div
                            key={idx}
                            className="flex-shrink-0 w-72 flex flex-col group/card cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="h-64 w-full rounded-xl overflow-hidden border border-[#C7B7A3] relative shadow-lg bg-white hover:shadow-[#6D2932]/20 transition-all duration-300 p-2">
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    className="w-full h-full object-contain transition-transform duration-500 group-hover/card:scale-105"
                                />
                                <div className="absolute inset-0 bg-[#561C24]/5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                            </div>

                            {/* Name/Title Display Below Image */}
                            <div className="mt-4 text-center px-2">
                                <h4 className="text-[#561C24] font-bold text-lg tracking-wide leading-tight group-hover/card:text-[#6D2932] transition-colors">
                                    {item.title}
                                </h4>
                                <div className="h-0.5 w-0 bg-[#6D2932] mx-auto mt-2 transition-all duration-300 group-hover/card:w-1/2"></div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Left Button */}
            <button
                onClick={() => scrollCarousel(scrollRef, 'left')}
                className="absolute -left-4 md:-left-12 top-1/3 -translate-y-1/2 z-20 bg-[#561C24] hover:bg-[#6D2932] text-[#E8D8C4] p-3 rounded-full border-2 border-[#561C24] hover:border-[#6D2932] transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-xl"
            >
                <ChevronLeft size={24} />
            </button>

            {/* Right Button */}
            <button
                onClick={() => scrollCarousel(scrollRef, 'right')}
                className="absolute -right-4 md:-right-12 top-1/3 -translate-y-1/2 z-20 bg-[#561C24] hover:bg-[#6D2932] text-[#E8D8C4] p-3 rounded-full border-2 border-[#561C24] hover:border-[#6D2932] transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-xl"
            >
                <ChevronRight size={24} />
            </button>
        </div>
    );

    return (
        // Changed main background to the cream color (#E8D8C4) and text to dark red (#561C24)
        <div className="bg-[#E8D8C4] text-[#561C24] overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-20 pb-12 md:pt-12 md:pb-20 px-4 sm:px-6 lg:px-8">
                <div className="absolute inset-0 opacity-40">
                    <div className="absolute top-20 left-10 w-32 h-32 bg-[#C7B7A3] rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#C7B7A3] rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-12 md:mb-16">
                        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-[#561C24]">
                            About <span className="text-[#6D2932]">SAISANSKRITHI</span>
                        </h1>
                        <p className="text-lg md:text-xl text-[#6D2932]">Our Journey of Excellence and Innovation</p>
                    </div>

                    {/* About Content */}
                    <div className="grid md:grid-cols-2 gap-8 items-center mb-10">
                        {/* Left Content */}
                        <div className="space-y-6 order-2 md:order-1">
                            <div className="space-y-4">
                                <h2 className="text-3xl md:text-4xl font-bold text-[#561C24]">Our Mission</h2>
                                <p className="text-[#561C24]/90 leading-relaxed text-lg">
                                    At SAISANSKRITHI GURUKUL, we believe in nurturing not just minds, but souls. Our mission is to create an educational ecosystem where ancient Sanskrit wisdom harmonizes with contemporary pedagogical methods.
                                </p>
                                <p className="text-[#6D2932] leading-relaxed text-lg">
                                    We are committed to empowering students with critical thinking, cultural values, and skills necessary for global success while maintaining our deep roots in Indian traditions.
                                </p>
                            </div>

                            <div className="space-y-3 pt-4">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-[#561C24]/10 rounded-lg mt-1">
                                        <Heart size={20} className="text-[#561C24]" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-[#561C24]">Student-Centric Approach</h3>
                                        <p className="text-[#6D2932] text-sm">Every student's unique potential is recognized and nurtured</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-[#561C24]/10 rounded-lg mt-1">
                                        <Globe size={20} className="text-[#561C24]" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-[#561C24]">Global Standards</h3>
                                        <p className="text-[#6D2932] text-sm">Maintaining international quality while embracing local values</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="relative h-80 md:h-96 group order-1 md:order-2">
                            <div className="absolute inset-0 bg-[#C7B7A3] rounded-2xl transform group-hover:scale-105 transition-transform duration-500"></div>
                            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#561C24]/20">
                                <img
                                    src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&h=500&fit=crop"
                                    alt="About SAISANSKRITHI"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#561C24]/40 via-transparent to-transparent opacity-20 group-hover:opacity-10 transition-opacity duration-500"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Achievements Section */}
            {/* Changed background to transparent/slightly darker cream */}
            <section className="py-10 md:py-10 px-4 sm:px-6 lg:px-8 bg-[#C7B7A3]/20">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-[#561C24]">Our Achievements</h2>
                    <p className="text-center text-[#6D2932] mb-12 max-w-2xl mx-auto">Milestones that define our commitment to excellence</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {achievements.map((item, idx) => (
                            <div
                                key={idx}
                                onMouseEnter={() => setHoveredCard(idx)}
                                onMouseLeave={() => setHoveredCard(null)}
                                // Cards are now white/light to pop against the cream background
                                className="group relative p-6 md:p-8 rounded-xl border border-[#C7B7A3] bg-white hover:border-[#561C24] transition-all duration-300 hover:scale-105 cursor-pointer shadow-lg hover:shadow-xl"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br from-[#C7B7A3]/10 to-[#E8D8C4]/10 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300`}></div>

                                <div className="relative z-10">
                                    <div className="text-[#561C24] mb-4 group-hover:scale-110 transition-transform duration-300">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-[#561C24] mb-2">{item.title}</h3>
                                    <p className="text-[#6D2932] text-sm">{item.description}</p>
                                </div>

                                <div className="absolute bottom-0 left-0 h-1 bg-[#561C24] w-0 group-hover:w-full transition-all duration-500 rounded-full"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Section with Continuous Scrolling */}
            <section className="py-10 md:py-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#561C24]">
                            In the <span className="text-[#6D2932]">Spotlight</span>
                        </h2>
                        <p className="text-[#6D2932] text-lg">Press coverage, awards, events and achievements that celebrate our journey</p>
                    </div>

                    {/* Press Coverage */}
                    <div className="mb-20">
                        <h3 className="text-2xl font-bold text-[#561C24] mb-8 flex items-center gap-2">
                            Press Coverage
                        </h3>
                        {renderGallery(pressItems, pressScrollRef, "Press")}
                    </div>

                    {/* Awards & Recognition */}
                    <div className="mb-20">
                        <h3 className="text-2xl font-bold text-[#561C24] mb-8 flex items-center gap-2">
                            Awards & Recognition
                        </h3>
                        {renderGallery(awardItems, awardsScrollRef, "Award")}
                    </div>

                    {/* Community & People */}
                    <div>
                        <h3 className="text-2xl font-bold text-[#561C24] mb-8 flex items-center gap-2">
                            Community Moments
                        </h3>
                        {renderGallery(communityItems, communityScrollRef, "People")}
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-10 md:py-10 px-4 sm:px-6 lg:px-8 bg-[#C7B7A3]/20">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-[#561C24]">Our Core Values</h2>
                    <p className="text-center text-[#6D2932] mb-12 max-w-2xl mx-auto">The pillars upon which we build excellence</p>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Integrity", desc: "Upholding the highest standards of honesty and ethical conduct in all our endeavors" },
                            { title: "Excellence", desc: "Pursuing continuous improvement and setting benchmarks of quality in education" },
                            { title: "Inclusivity", desc: "Creating an environment where every individual feels valued and empowered" }
                        ].map((value, idx) => (
                            <div
                                key={idx}
                                className="p-8 rounded-xl border border-[#C7B7A3] bg-white hover:border-[#561C24] hover:shadow-xl hover:shadow-[#561C24]/10 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-lg bg-[#561C24] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <span className="text-[#E8D8C4] font-bold text-lg">{idx + 1}</span>
                                </div>
                                <h3 className="text-2xl font-bold text-[#561C24] mb-3">{value.title}</h3>
                                <p className="text-[#6D2932]">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-10 md:py-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#561C24]">Join Our Community</h2>
                    <p className="text-lg text-[#6D2932] mb-8 leading-relaxed">
                        Be part of a transformative educational experience that honors tradition while embracing innovation. Let's shape the future together.
                    </p>
                    <button className="bg-[#561C24] text-[#E8D8C4] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#6D2932] transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl inline-flex items-center gap-2">
                        Start Your Journey
                        <ChevronRight size={20} />
                    </button>
                </div>
            </section>

            <style jsx>{`
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fadeInLeft {
          animation: fadeInLeft 0.8s ease-out;
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none; 
          scrollbar-width: none; 
        }
      `}</style>
        </div>
    );
};

export default About;