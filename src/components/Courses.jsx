import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { Search, Filter, Clock, Users, Star, BookOpen, TrendingUp, Award, PlayCircle, X } from 'lucide-react';

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const categories = ['All', 'Sanskrit', 'Vedic Studies', 'Yoga', 'Ayurveda', 'Philosophy', 'Meditation'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const sampleCourses = [
    {
      id: 1,
      title: "Introduction to Sanskrit Language",
      description: "Learn the fundamentals of Sanskrit grammar, pronunciation, and basic vocabulary in this comprehensive beginner course.",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&h=600&fit=crop",
      category: "Sanskrit",
      level: "Beginner",
      duration: "8 weeks",
      students: 1234,
      rating: 4.8,
      lessons: 24,
      price: "$49"
    },
    {
      id: 2,
      title: "Advanced Vedic Philosophy",
      description: "Dive deep into the philosophical concepts of the Vedas and Upanishads with expert guidance and ancient texts.",
      image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&h=600&fit=crop",
      category: "Vedic Studies",
      level: "Advanced",
      duration: "12 weeks",
      students: 856,
      rating: 4.9,
      lessons: 36,
      price: "$99"
    },
    {
      id: 3,
      title: "Hatha Yoga: Complete Foundation",
      description: "Master the traditional practice of Hatha Yoga with detailed instruction on asanas, pranayama, and meditation techniques.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
      category: "Yoga",
      level: "Beginner",
      duration: "6 weeks",
      students: 2105,
      rating: 4.7,
      lessons: 18,
      price: "$39"
    },
  ];


  const [courses, setCourses] = useState(sampleCourses);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const q = query(collection(db, "courses"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          setCourses(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <section id="courses" className="py-20 bg-gradient-to-br from-[#E8D8C4] to-[#C7B7A3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#561C24] mb-4">Our Courses</h2>
          <div className="w-24 h-1 bg-[#6D2932] mx-auto"></div>
        </div>
        <section className="container mx-auto px-6 py-10 -mt-5">
          {/* Courses Grid */}
          {filteredCourses.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
              <p className="text-2xl text-gray-500 mb-4">No courses found matching your criteria</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setSelectedLevel('All');
                }}
                className="px-6 py-3 bg-[#561C24] text-white rounded-lg font-semibold hover:bg-[#6D2932] transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <article
                  key={course.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                >
                  {/* Course Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={course.imageUrl || course.image}
                      alt={course.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-[#561C24] text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {course.level}
                    </div>
                    <div className="absolute top-4 left-4 bg-white text-[#561C24] px-3 py-1 rounded-full text-sm font-bold">
                      {course.price}
                    </div>
                  </div>

                  {/* Course Content */}
                  <div className="p-6">
                    {/* Category Badge */}
                    <div className="inline-block px-3 py-1 bg-[#E8D8C4] text-[#561C24] rounded-full text-xs font-semibold mb-3">
                      {course.category}
                    </div>

                    {/* Course Title */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-[#561C24] transition-colors">
                      {course.title}
                    </h3>

                    {/* Course Description */}
                    <p className="text-gray-600 mb-4 leading-relaxed line-clamp-2">
                      {course.description}
                    </p>

                    {/* Course Stats */}
                    <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-gray-100">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Clock className="w-4 h-4 text-[#561C24]" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <BookOpen className="w-4 h-4 text-[#561C24]" />
                        <span>{course.lessons} lessons</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Users className="w-4 h-4 text-[#561C24]" />
                        <span>{course.students}</span>
                      </div>
                    </div>

                    {/* Rating and Enroll Button */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-bold text-gray-900">{course.rating}</span>
                        <span className="text-sm text-gray-500">({course.students})</span>
                      </div>
                      <button className="px-6 py-2 bg-[#561C24] text-white rounded-lg font-semibold hover:bg-[#6D2932] transition-colors">
                        Enroll Now
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </section>
  );
};

export default Courses;