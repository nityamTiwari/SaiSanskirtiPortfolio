import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { Calendar, ArrowRight } from 'lucide-react';

const Blog = () => {
  const sampleBlogPosts = [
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
    }
  ];


  const [blogPosts, setBlogPosts] = useState(sampleBlogPosts);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"), limit(3));
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          setBlogPosts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchBlogs();
  }, []);


  const getExcerpt = (post) => {
    if (post.description) return post.description;
    if (post.content) {
      const plain = post.content.replace(/<[^>]+>/g, '');
      return plain.length > 140 ? plain.slice(0, 140) + '...' : plain;
    }
    return '';
  };

  return (
    <section id="blog" className="py-20 bg-gradient-to-br from-[#C7B7A3] to-[#E8D8C4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#561C24] mb-4">
            Latest from Our Blog
          </h2>
          <div className="w-24 h-1 bg-[#6D2932] mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              {/* Image */}
              <div className="relative h-64 bg-gradient-to-br from-orange-900 to-red-900 overflow-hidden">
                <img 
                  src={post.imageUrl || post.image}
                  alt={post.title}
                  className="w-full h-full object-cover opacity-90 hover:opacity-100 hover:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-orange-600 text-sm font-semibold mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                
                <a href="/BlogDetail">
                <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-orange-600 transition-colors">
                  {post.title}
                </h3>
                </a>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {getExcerpt(post)}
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
      </div>
    </section>
  );
};

export default Blog;