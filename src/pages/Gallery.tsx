import { useState } from 'react';
import Card from '../components/ui/Card';
import Section from '../components/ui/Section';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Photos', icon: '🖼️' },
    { id: 'campus', name: 'Campus', icon: '🏫' },
    { id: 'classroom', name: 'Classrooms', icon: '📚' },
    { id: 'events', name: 'Events', icon: '🎉' },
    { id: 'sports', name: 'Sports', icon: '⚽' },
    { id: 'students', name: 'Student Life', icon: '👨‍🎓' },
  ];

  // Sample gallery data - replace with actual images
  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: 'School Entrance',
      category: 'campus',
      image: '/images/gallery/entrance.jpg',
      description: 'Main entrance to Kasambira Primary School',
    },
    {
      id: 2,
      title: 'Classroom Learning',
      category: 'classroom',
      image: '/images/gallery/classroom1.jpg',
      description: 'Students engaged in interactive learning',
    },
    {
      id: 3,
      title: 'Sports Day 2024',
      category: 'events',
      image: '/images/gallery/sports-day.jpg',
      description: 'Annual sports day celebration',
    },
    {
      id: 4,
      title: 'Football Team',
      category: 'sports',
      image: '/images/gallery/football.jpg',
      description: 'Our school football team',
    },
    {
      id: 5,
      title: 'Morning Assembly',
      category: 'students',
      image: '/images/gallery/assembly.jpg',
      description: 'Daily morning assembly',
    },
    {
      id: 6,
      title: 'Library',
      category: 'campus',
      image: '/images/gallery/library.jpg',
      description: 'School library and resource center',
    },
    {
      id: 7,
      title: 'Science Class',
      category: 'classroom',
      image: '/images/gallery/science.jpg',
      description: 'Students in science class',
    },
    {
      id: 8,
      title: 'Graduation Ceremony',
      category: 'events',
      image: '/images/gallery/graduation.jpg',
      description: 'P.7 graduation ceremony',
    },
    {
      id: 9,
      title: 'Playground',
      category: 'campus',
      image: '/images/gallery/playground.jpg',
      description: 'Students enjoying break time',
    },
    {
      id: 10,
      title: 'Music Class',
      category: 'students',
      image: '/images/gallery/music.jpg',
      description: 'Music and arts activities',
    },
    {
      id: 11,
      title: 'Cultural Day',
      category: 'events',
      image: '/images/gallery/cultural.jpg',
      description: 'Cultural day celebrations',
    },
    {
      id: 12,
      title: 'Computer Lab',
      category: 'classroom',
      image: '/images/gallery/computers.jpg',
      description: 'Students learning computer skills',
    },
  ];

  const filteredItems =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
            <p className="text-xl text-gray-100">
              A visual journey through life at Kasambira Primary School
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <Section background="white" padding="md">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'bg-purple-600 text-white shadow-lg scale-105'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category.icon} {category.name}
              </button>
            ))}
          </div>
        </div>
      </Section>

      {/* Photo Gallery */}
      <Section background="gray" padding="lg">
        <div className="max-w-7xl mx-auto">
          {filteredItems.length === 0 ? (
            <Card className="text-center py-12">
              <div className="text-6xl mb-4">📷</div>
              <h3 className="text-2xl font-bold text-gray-600 mb-2">No photos found</h3>
              <p className="text-gray-500">Try selecting a different category</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <div key={item.id}>
                  <Card hover padding="none" className="overflow-hidden group cursor-pointer">
                    <div className="aspect-square bg-gradient-to-br from-purple-100 to-purple-200 relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center text-6xl">
                        {categories.find((c) => c.id === item.category)?.icon || '🖼️'}
                      </div>
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="text-white text-center px-4">
                          <svg
                            className="w-12 h-12 mx-auto mb-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                            />
                          </svg>
                          <p className="text-sm font-semibold">View Photo</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-blue-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>
      </Section>

      {/* Video Gallery Section */}
      <Section background="blue" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Video Gallery</h2>
            <p className="text-gray-600">Watch highlights from school events and activities</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card hover className="group cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-blue-200 to-blue-300 rounded-lg mb-4 relative overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                  <p className="text-white font-semibold">School Tour 2024</p>
                </div>
              </div>
              <h3 className="font-bold text-blue-900 mb-2">Virtual School Tour</h3>
              <p className="text-sm text-gray-600">Take a virtual tour of our facilities</p>
            </Card>

            <Card hover className="group cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-green-200 to-green-300 rounded-lg mb-4 relative overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                  <p className="text-white font-semibold">Sports Day Highlights</p>
                </div>
              </div>
              <h3 className="font-bold text-blue-900 mb-2">Annual Sports Day</h3>
              <p className="text-sm text-gray-600">Highlights from our sports competition</p>
            </Card>

            <Card hover className="group cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-purple-200 to-purple-300 rounded-lg mb-4 relative overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-8 h-8 text-purple-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                  <p className="text-white font-semibold">Graduation 2024</p>
                </div>
              </div>
              <h3 className="font-bold text-blue-900 mb-2">P.7 Graduation Ceremony</h3>
              <p className="text-sm text-gray-600">Celebrating our graduating class</p>
            </Card>
          </div>
        </div>
      </Section>

      {/* Gallery Stats */}
      <Section background="white" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            <Card hover className="text-center">
              <div className="text-5xl mb-3">📸</div>
              <div className="text-3xl font-bold text-blue-900 mb-2">500+</div>
              <p className="text-gray-600">Photos</p>
            </Card>

            <Card hover className="text-center">
              <div className="text-5xl mb-3">🎥</div>
              <div className="text-3xl font-bold text-blue-900 mb-2">20+</div>
              <p className="text-gray-600">Videos</p>
            </Card>

            <Card hover className="text-center">
              <div className="text-5xl mb-3">📅</div>
              <div className="text-3xl font-bold text-blue-900 mb-2">50+</div>
              <p className="text-gray-600">Events Covered</p>
            </Card>

            <Card hover className="text-center">
              <div className="text-5xl mb-3">🏆</div>
              <div className="text-3xl font-bold text-blue-900 mb-2">100+</div>
              <p className="text-gray-600">Achievements</p>
            </Card>
          </div>
        </div>
      </Section>

      {/* Upload Notice */}
      <Section background="gradient" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div>
            <Card className="bg-gradient-to-r from-blue-900 to-blue-800 text-white text-center">
              <div className="text-5xl mb-4">📷</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Share Your Memories</h2>
              <p className="text-lg mb-6 text-gray-100">
                Do you have photos from school events? We'd love to feature them in our gallery.
                Share your memories with the Kasambira Primary School community.
              </p>
              <button className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-md hover:shadow-lg">
                Submit Photos
              </button>
            </Card>
          </div>
        </div>
      </Section>

      {/* Recent Highlights */}
      <Section background="white" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Recent Highlights</h2>
            <p className="text-gray-600">Latest photos from school activities</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card hover>
              <div className="aspect-video bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-lg mb-4 flex items-center justify-center text-6xl">
                🎓
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Academic Excellence</h3>
              <p className="text-gray-600 text-sm mb-3">
                Our students receiving awards for outstanding performance
              </p>
              <span className="text-xs text-gray-500">February 2025</span>
            </Card>

            <Card hover>
              <div className="aspect-video bg-gradient-to-br from-green-100 to-green-200 rounded-lg mb-4 flex items-center justify-center text-6xl">
                🌳
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Environmental Day</h3>
              <p className="text-gray-600 text-sm mb-3">
                Students participating in tree planting activities
              </p>
              <span className="text-xs text-gray-500">January 2025</span>
            </Card>

            <Card hover>
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg mb-4 flex items-center justify-center text-6xl">
                📚
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Reading Week</h3>
              <p className="text-gray-600 text-sm mb-3">
                Students enjoying books during our annual reading week
              </p>
              <span className="text-xs text-gray-500">January 2025</span>
            </Card>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Gallery;
