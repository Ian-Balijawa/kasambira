import { useState } from 'react';
import Card from '../components/ui/Card';
import Section from '../components/ui/Section';
import { newsEvents } from '../data/schoolData';

const News = () => {
  const [filter, setFilter] = useState<'all' | 'news' | 'event' | 'achievement'>('all');

  const filteredNews =
    filter === 'all' ? newsEvents : newsEvents.filter((item) => item.type === filter);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'news':
        return 'bg-blue-100 text-blue-800';
      case 'event':
        return 'bg-green-100 text-green-800';
      case 'achievement':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'news':
        return '📰';
      case 'event':
        return '📅';
      case 'achievement':
        return '🏆';
      default:
        return '📋';
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div
            // initial={{ opacity: 0, y: 20 }}
            // animate={{ opacity: 1, y: 0 }}
            // transition={{ duration: 0.2 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Events</h1>
            <p className="text-xl text-gray-100">
              Stay updated with the latest happenings at Kasambira Primary School
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <Section background="white" padding="md">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                filter === 'all'
                  ? 'bg-blue-900 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('news')}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                filter === 'news'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              📰 News
            </button>
            <button
              onClick={() => setFilter('event')}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                filter === 'event'
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              📅 Events
            </button>
            <button
              onClick={() => setFilter('achievement')}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                filter === 'achievement'
                  ? 'bg-yellow-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              🏆 Achievements
            </button>
          </div>
        </div>
      </Section>

      {/* News Feed */}
      <Section background="gray" padding="lg">
        <div className="max-w-6xl mx-auto">
          {filteredNews.length === 0 ? (
            <Card className="text-center py-12">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-2xl font-bold text-gray-600 mb-2">No items found</h3>
              <p className="text-gray-500">Check back later for updates</p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNews.map((item) => (
                <div key={item.id}>
                  <Card hover className="h-full flex flex-col">
                    <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg mb-4 flex items-center justify-center">
                      <span className="text-6xl">{getTypeIcon(item.type)}</span>
                    </div>
                    <div className="flex-1">
                      <div
                        className={`inline-block ${getTypeColor(item.type)} px-3 py-1 rounded-full text-xs font-semibold mb-3`}
                      >
                        {item.type.toUpperCase()}
                      </div>
                      <h3 className="text-xl font-bold text-blue-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{item.excerpt}</p>
                    </div>
                    <div className="pt-4 border-t flex justify-between items-center">
                      <p className="text-xs text-gray-500">
                        {new Date(item.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                      <button className="text-blue-900 hover:text-blue-700 text-sm font-semibold">
                        Read More →
                      </button>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>
      </Section>

      {/* Upcoming Events Highlight */}
      <Section background="blue" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Upcoming Events</h2>
            <p className="text-gray-600">Mark your calendar for these important dates</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card hover className="bg-gradient-to-br from-green-600 to-green-700 text-white">
              <div className="flex items-start">
                <div className="text-5xl mr-4">📅</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">Annual Sports Day</h3>
                  <p className="text-gray-100 mb-4">
                    Join us for our annual sports day featuring various athletic competitions and
                    fun activities for all students.
                  </p>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>March 20, 2025</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card hover className="bg-gradient-to-br from-blue-600 to-blue-700 text-white">
              <div className="flex items-start">
                <div className="text-5xl mr-4">🎓</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">Term End Ceremony</h3>
                  <p className="text-gray-100 mb-4">
                    Celebrating student achievements and academic excellence as we close the term.
                  </p>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>April 15, 2025</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card hover className="bg-gradient-to-br from-purple-600 to-purple-700 text-white">
              <div className="flex items-start">
                <div className="text-5xl mr-4">👨‍👩‍👧‍👦</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">Parents' Day</h3>
                  <p className="text-gray-100 mb-4">
                    An opportunity for parents to engage with teachers and review student progress.
                  </p>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>February 28, 2025</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card hover className="bg-gradient-to-br from-orange-600 to-orange-700 text-white">
              <div className="flex items-start">
                <div className="text-5xl mr-4">🎭</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">Cultural Day</h3>
                  <p className="text-gray-100 mb-4">
                    Celebrating diversity through music, dance, drama, and traditional attire.
                  </p>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>May 10, 2025</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      {/* Newsletter Signup */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div>
            <Card className="bg-gradient-to-r from-blue-900 to-blue-800 text-white text-center">
              <div className="text-5xl mb-4">✉️</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Informed</h2>
              <p className="text-lg mb-8 text-gray-100">
                Subscribe to our newsletter to receive updates about school news, events, and
                important announcements directly to your inbox.
              </p>
              <form className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-md hover:shadow-lg"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </Section>

      {/* Latest Achievements */}
      <Section background="gradient" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Recent Achievements
            </h2>
            <p className="text-gray-600">Celebrating excellence and success</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card hover className="text-center">
              <div className="text-6xl mb-4">🏆</div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Outstanding PLE Results</h3>
              <p className="text-gray-700 mb-2">
                23 First Division students out of 71 candidates in 2020
              </p>
              <span className="text-sm text-gray-500">December 2020</span>
            </Card>

            <Card hover className="text-center">
              <div className="text-6xl mb-4">⚽</div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Sports Championship</h3>
              <p className="text-gray-700 mb-2">
                Won inter-school football tournament at district level
              </p>
              <span className="text-sm text-gray-500">Recent</span>
            </Card>

            <Card hover className="text-center">
              <div className="text-6xl mb-4">📈</div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Enrollment Growth</h3>
              <p className="text-gray-700 mb-2">
                From 132 to 601 students - demonstrating community trust
              </p>
              <span className="text-sm text-gray-500">2016-2025</span>
            </Card>
          </div>
        </div>
      </Section>

      {/* Academic Calendar Preview */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Academic Calendar</h2>
            <p className="text-gray-600">Important dates for the current academic year</p>
          </div>

          <Card>
            <div className="space-y-4">
              <div className="flex items-start pb-4 border-b">
                <div className="w-16 h-16 bg-blue-900 text-white rounded-lg flex flex-col items-center justify-center mr-4 flex-shrink-0">
                  <div className="text-xs">FEB</div>
                  <div className="text-2xl font-bold">10</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-blue-900 mb-1">Term 1 Opening</h4>
                  <p className="text-gray-600 text-sm">School reopens for the first term of 2025</p>
                </div>
              </div>

              <div className="flex items-start pb-4 border-b">
                <div className="w-16 h-16 bg-green-600 text-white rounded-lg flex flex-col items-center justify-center mr-4 flex-shrink-0">
                  <div className="text-xs">APR</div>
                  <div className="text-2xl font-bold">15</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-blue-900 mb-1">Term 1 Closing</h4>
                  <p className="text-gray-600 text-sm">End of first term and holidays begin</p>
                </div>
              </div>

              <div className="flex items-start pb-4 border-b">
                <div className="w-16 h-16 bg-purple-600 text-white rounded-lg flex flex-col items-center justify-center mr-4 flex-shrink-0">
                  <div className="text-xs">MAY</div>
                  <div className="text-2xl font-bold">06</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-blue-900 mb-1">Term 2 Opening</h4>
                  <p className="text-gray-600 text-sm">School reopens for the second term</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-16 h-16 bg-orange-600 text-white rounded-lg flex flex-col items-center justify-center mr-4 flex-shrink-0">
                  <div className="text-xs">AUG</div>
                  <div className="text-2xl font-bold">01</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-blue-900 mb-1">Term 2 Closing</h4>
                  <p className="text-gray-600 text-sm">End of second term and mid-year holidays</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
};

export default News;
