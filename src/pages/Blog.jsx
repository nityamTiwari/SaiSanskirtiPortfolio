import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      date: "October 2024",
      title: "The Importance of Sanskrit in Modern Education",
      description: "Discovering how ancient wisdom can shape contemporary learning...",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&h=600&fit=crop"
    },
    {
      id: 2,
      date: "September 2024",
      title: "Building Character Through Traditional Values",
      description: "Exploring the timeless principles that guide moral development...",
      image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&h=600&fit=crop"
    },
    {
      id: 3,
      date: "August 2024",
      title: "Integrating Vedic Knowledge in Daily Life",
      description: "Practical applications of ancient teachings in our modern world...",
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&h=600&fit=crop"
    },
    {
      id: 4,
      date: "July 2024",
      title: "The Science Behind Ancient Meditation Practices",
      description: "Understanding the neurological benefits of traditional mindfulness techniques...",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop"
    },
    {
      id: 5,
      date: "June 2024",
      title: "Yoga Philosophy: Beyond the Physical Practice",
      description: "Delving into the spiritual and philosophical foundations of yoga...",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop"
    },
    {
      id: 6,
      date: "May 2024",
      title: "Ayurveda in the Modern Kitchen",
      description: "Incorporating ancient nutritional wisdom into contemporary cooking...",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=600&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-10 max-w-7xl md:py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Text Content */}
          <div className="space-y-6 relative z-10">
            <div className="inline-block px-4 py-2 bg-orange-100 rounded-full">
              <span className="text-orange-800 font-semibold text-sm">Explore Ancient Wisdom</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Discover the Wisdom of
              <span className="text-[#561C24]"> Vedic Knowledge</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed pr-8">
              Join us on a journey through timeless teachings that blend ancient wisdom with modern insights. Explore how traditional knowledge can enrich your daily life.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="px-8 py-4 bg-[#561C24] text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors shadow-lg hover:shadow-xl">
                Start Reading
              </button>
              <button className="px-8 py-4 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition-colors border-2 border-orange-600">
                Subscribe
              </button>
            </div>
          </div>

          {/* Right Side - New Bento Grid Style Image Section */}
          <div className="h-[500px] w-full mt-8 md:mt-0 grid grid-cols-12 grid-rows-6 gap-4 p-4 bg-orange-100/50 rounded-[40px]">
            {/* Large Left Image spanning full height */}
            <div className="col-span-7 row-span-6 relative rounded-3xl overflow-hidden group shadow-lg cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&h=1000&fit=crop"
                alt="Vedic texts main"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#561C24]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-semibold">Ancient Manuscripts</span>
              </div>
            </div>

            {/* Top Right Image */}
            <div className="col-span-5 row-span-3 relative rounded-3xl overflow-hidden group shadow-lg cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop"
                alt="Meditation pose"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>

            {/* Bottom Right Image */}
            <div className="col-span-5 row-span-3 relative rounded-3xl overflow-hidden group shadow-lg cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=400&fit=crop"
                alt="Ancient manuscripts details"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>
          </div>

        </div>
      </section>

      {/* Blog Section */}
      <section className="container mx-auto px-6 py-10 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Latest from Our Blog
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto"></div>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              {/* Image */}
              <div className="relative h-64 bg-gradient-to-br from-orange-900 to-red-900 overflow-hidden group">
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-orange-600 text-sm font-semibold mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                
                <a href="/BlogDetail" className="block">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-orange-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                </a>
                
                <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                  {post.description}
                </p>
                
                <a href="/BlogDetail">
                  <button className="flex items-center gap-2 text-orange-600 font-semibold hover:gap-3 transition-all group cursor-pointer">
                    Read More 
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      
      {/* Bottom Spacer */}
      <div className="h-20"></div>
    </div>
  );
};

export default Blog;