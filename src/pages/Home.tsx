import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Section from '../components/ui/Section';
import { newsEvents, quickStats, schoolInfo, schoolValues } from '../data/schoolData';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white min-h-[700px] flex items-center">
        {/* Overlay layers */}
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10"></div>

        {/* Animated gradient orbs */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500 rounded-full opacity-10 blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl">
            <div>
              {/* Motto Badge */}
              <div className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-6 py-3 rounded-full mb-8 shadow-xl">
                <p className="text-sm font-bold flex items-center gap-2">
                  <span className="text-lg">✨</span>
                  {schoolInfo.motto}
                </p>
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
                Welcome to
                <br />
                <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent">
                  {schoolInfo.name}
                </span>
              </h1>

              {/* Subheading with Stats */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 mb-8 border border-white/20 shadow-2xl">
                <p className="text-xl md:text-2xl text-gray-100 leading-relaxed mb-6">
                  Providing quality education and nurturing tomorrow's citizens of character since{' '}
                  <span className="font-bold text-yellow-400">{schoolInfo.established}</span>.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-3xl font-bold text-yellow-400">132</div>
                    <p className="text-sm text-gray-300">Started with</p>
                  </div>
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-3xl font-bold text-yellow-400">
                      {schoolInfo.currentStudents}
                    </div>
                    <p className="text-sm text-gray-300">Students today</p>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/admissions"
                  className="transform hover:scale-105 transition-transform duration-200"
                >
                  <Button variant="success" size="lg" className="w-full sm:w-auto shadow-xl">
                    📝 Apply Now
                  </Button>
                </Link>
                <Link
                  to="/about"
                  className="transform hover:scale-105 transition-transform duration-200"
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:text-blue-900 shadow-xl"
                  >
                    📖 Learn More
                  </Button>
                </Link>
                <Link
                  to="/contact"
                  className="transform hover:scale-105 transition-transform duration-200"
                >
                  <Button
                    variant="ghost"
                    size="lg"
                    className="w-full sm:w-auto bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 shadow-xl"
                  >
                    📞 Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              ></path>
            </svg>
          </div>
        </div>
      </section>

      {/* Enhanced Quick Stats Section */}
      <Section background="white" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickStats.map((stat, index) => (
              <div key={index} className="group">
                <Card
                  hover
                  className="text-center h-full bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="relative">
                    {/* Icon background glow */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 bg-blue-100 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-300"></div>
                    </div>
                    {/* Icon */}
                    <div className="relative text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="text-5xl font-bold text-blue-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-semibold">{stat.label}</div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Enhanced Welcome Message Section */}
      <Section background="gradient" padding="lg">
        <div className="max-w-5xl mx-auto">
          <Card className="bg-gradient-to-br from-white to-blue-50 shadow-2xl">
            <div className="text-center mb-8">
              <div className="inline-block bg-blue-100 text-blue-900 px-6 py-2 rounded-full text-sm font-bold mb-6">
                ❓ WHY CHOOSE US
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
                Why Choose Kasambira Primary School?
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-900 rounded-lg flex items-center justify-center text-white text-xl">
                    🎓
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">Quality Education</h3>
                    <p className="text-gray-700 text-sm">
                      Committed to empowering and nurturing students since {schoolInfo.established}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center text-white text-xl">
                    📈
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">Proven Growth</h3>
                    <p className="text-gray-700 text-sm">
                      From 132 to {schoolInfo.currentStudents} students - a testament to trust
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center text-white text-xl">
                    ⭐
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">Character Development</h3>
                    <p className="text-gray-700 text-sm">
                      Equipping students to become future agents of positive change
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="bg-gradient-to-br from-blue-900 to-purple-900 text-white p-8 rounded-2xl shadow-xl">
                  <div className="text-5xl mb-6">🎯</div>
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>

                  <div className="h-1 w-20 bg-yellow-400 mb-6"></div>
                  <p className="text-lg italic leading-relaxed text-gray-100">
                    "{schoolInfo.mission}"
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Enhanced School Values */}
      <Section background="white" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-blue-100 text-blue-900 px-6 py-2 rounded-full text-sm font-bold mb-6">
              💎 OUR CORE VALUES
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              Values That Define Us
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              These fundamental principles guide everything we do at Kasambira Primary School
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schoolValues.map((value, index) => (
              <div key={index} className="group">
                <Card
                  hover
                  className="h-full bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="relative">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100 rounded-full opacity-20 -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>

                    <div className="relative">
                      {/* Icon */}
                      <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                        {value.icon}
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-bold text-blue-900 mb-4 group-hover:text-blue-700 transition-colors duration-300">
                        {value.title}
                      </h3>

                      {/* Divider */}
                      <div className="h-1 w-16 bg-gradient-to-r from-blue-600 to-purple-600 mb-4 group-hover:w-24 transition-all duration-300"></div>

                      {/* Description */}
                      <p className="text-gray-700 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Enhanced Academic Excellence Section */}
      <Section background="blue" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-block bg-blue-100 text-blue-900 px-6 py-2 rounded-full text-sm font-bold mb-6">
                🏆 ACADEMIC EXCELLENCE
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
                Outstanding Performance
              </h2>

              <Card className="mb-6 bg-gradient-to-br from-green-50 to-green-100 border-l-4 border-green-600">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                    71
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">2020 PLE Candidates</p>
                    <p className="text-2xl font-bold text-green-900">23 First Division</p>
                  </div>
                </div>
              </Card>

              <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                Our commitment to quality education is reflected in our outstanding academic
                performance and the holistic development of every student.
              </p>

              {/* Features List */}
              <div className="space-y-4 mb-8">
                {[
                  { icon: '👨‍🏫', text: 'Experienced and qualified teaching staff' },
                  { icon: '📚', text: 'Comprehensive curriculum from Baby to P.7' },
                  { icon: '👥', text: 'Small class sizes for personalized attention' },
                  { icon: '🛡️', text: 'Safe and supportive learning environment' },
                  { icon: '💪', text: 'Character development and spiritual values' },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-xl">
                      {item.icon}
                    </div>
                    <span className="text-gray-700 font-medium pt-2">{item.text}</span>
                  </div>
                ))}
              </div>

              <Link to="/academics">
                <Button variant="primary" size="lg" className="shadow-lg hover:shadow-xl">
                  View Academic Programs →
                </Button>
              </Link>
            </div>

            {/* Right Content - Vision & Mission Card */}
            <div>
              <Card className="bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white shadow-2xl">
                <div className="relative overflow-hidden">
                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 rounded-full -mr-20 -mt-20"></div>
                  <div className="absolute bottom-0 left-0 w-40 h-40 bg-white opacity-5 rounded-full -ml-20 -mb-20"></div>

                  <div
                    className="relative
 space-y-8"
                  >
                    {/* Vision */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-yellow-400 rounded-lg flex items-center justify-center text-2xl">
                          🎯
                        </div>
                        <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-bold">
                          OUR VISION
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-4">Where We're Headed</h3>
                      <div className="h-1 w-20 bg-yellow-400 mb-4"></div>
                      <p className="text-lg leading-relaxed italic text-gray-100">
                        "{schoolInfo.vision}"
                      </p>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-white/20"></div>

                    {/* Mission */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-green-400 rounded-lg flex items-center justify-center text-2xl">
                          🎓
                        </div>
                        <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-bold">
                          OUR MISSION
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-4">What We Do</h3>
                      <div className="h-1 w-20 bg-green-400 mb-4"></div>
                      <p className="text-lg leading-relaxed italic text-gray-100">
                        "{schoolInfo.mission}"
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Section>

      {/* Enhanced Infrastructure Section */}
      <Section background="white" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-purple-100 text-purple-900 px-6 py-2 rounded-full text-sm font-bold mb-6">
              🏫 MODERN FACILITIES
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              World-Class Infrastructure
            </h2>
            <p className="text-gray-600 text-lg">
              Our {schoolInfo.landSize} campus features modern infrastructure for optimal learning
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🏫',
                title: 'Classrooms',
                description: 'Modern, well-ventilated classrooms equipped for effective learning',
                color: 'from-blue-500 to-blue-600',
              },
              {
                icon: '📚',
                title: 'Library',
                description: 'Resource center with books and learning materials',
                color: 'from-green-500 to-green-600',
              },
              {
                icon: '⚽',
                title: 'Sports Facilities',
                description: 'Playground and sports facilities for physical education',
                color: 'from-purple-500 to-purple-600',
              },
            ].map((facility, index) => (
              <div key={index} className="group">
                <Card
                  hover
                  className="text-center h-full bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  {/* Icon with gradient background */}
                  <div className="relative mb-6">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${facility.color} opacity-10 rounded-2xl group-hover:scale-110 transition-transform duration-300`}
                    ></div>
                    <div className="relative text-7xl py-6 group-hover:scale-110 transition-transform duration-300">
                      {facility.icon}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-blue-900 mb-4 group-hover:text-blue-700 transition-colors duration-300">
                    {facility.title}
                  </h3>

                  <div
                    className={`h-1 w-16 bg-gradient-to-r ${facility.color} mx-auto mb-4 group-hover:w-24 transition-all duration-300`}
                  ></div>

                  <p className="text-gray-600 leading-relaxed">{facility.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Enhanced Latest News & Events */}
      <Section background="gray" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-orange-100 text-orange-900 px-6 py-2 rounded-full text-sm font-bold mb-6">
              📰 STAY INFORMED
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              Latest News & Events
            </h2>
            <p className="text-gray-600 text-lg">
              Stay updated with what's happening at Kasambira Primary School
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {newsEvents.slice(0, 3).map((item) => (
              <div key={item.id} className="group">
                <Card
                  hover
                  className="h-full bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  {/* Image/Icon Area */}
                  <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl mb-4 flex items-center justify-center overflow-hidden relative group-hover:scale-105 transition-transform duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
                    <span className="relative text-7xl group-hover:scale-110 transition-transform duration-300">
                      {item.type === 'news' ? '📰' : item.type === 'event' ? '📅' : '🏆'}
                    </span>
                  </div>

                  {/* Badge */}
                  <div
                    className={`inline-block px-4 py-1 rounded-full text-xs font-bold mb-4 ${
                      item.type === 'news'
                        ? 'bg-blue-100 text-blue-900'
                        : item.type === 'event'
                          ? 'bg-green-100 text-green-900'
                          : 'bg-purple-100 text-purple-900'
                    }`}
                  >
                    {item.type.toUpperCase()}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.excerpt}</p>

                  {/* Date */}
                  <div className="flex items-center text-xs text-gray-500">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {new Date(item.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                </Card>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/news">
              <Button variant="primary" size="lg" className="shadow-lg hover:shadow-xl">
                View All News & Events →
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* Enhanced Testimonials Section */}
      <Section background="gradient" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-green-100 text-green-900 px-6 py-2 rounded-full text-sm font-bold mb-6">
              💬 PARENT TESTIMONIALS
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">What Parents Say</h2>
            <p className="text-gray-600 text-lg">Real experiences from our school community</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                initial: 'P',
                color: 'from-blue-900 to-blue-700',
                role: 'Parent of P.5 Student',
                quote:
                  'The transformation in my child since joining Kasambira Primary School has been remarkable. The teachers are dedicated, and the environment is truly nurturing.',
              },
              {
                initial: 'P',
                color: 'from-green-600 to-green-700',
                role: 'Parent of P.7 Student',
                quote:
                  "Excellent academic standards combined with strong moral values. I'm confident my child is receiving the best education and character development.",
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="text-left bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="flex items-center mb-6">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${testimonial.color} rounded-full flex items-center justify-center text-white font-bold text-2xl mr-4 shadow-lg`}
                  >
                    {testimonial.initial}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">Parent Testimonial</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>

                {/* Quote icon */}
                <div className="text-5xl text-blue-200 mb-4">"</div>

                <p className="text-gray-700 text-lg italic leading-relaxed relative">
                  {testimonial.quote}
                </p>

                {/* Star Rating */}
                <div className="flex gap-1 mt-6">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Enhanced CTA Section */}
      <Section background="white" padding="lg">
        <div className="max-w-5xl mx-auto">
          <Card className="bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white text-center shadow-2xl overflow-hidden">
            <div className="relative">
              {/* Decorative background */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -ml-32 -mt-32"></div>
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mb-32"></div>

              <div className="relative">
                {/* Icon */}
                <div className="text-7xl mb-6">🎓</div>

                <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Join Our School?</h2>

                <div className="h-1 w-32 bg-yellow-400 mx-auto mb-6"></div>

                <p className="text-xl md:text-2xl mb-8 text-gray-100 leading-relaxed">
                  Give your child the gift of quality education and character development. Enroll
                  today and become part of our growing family.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/admissions"
                    className="transform hover:scale-105 transition-transform duration-200"
                  >
                    <Button variant="success" size="lg" className="w-full sm:w-auto shadow-xl">
                      📝 Download Application Form
                    </Button>
                  </Link>
                  <Link
                    to="/contact"
                    className="transform hover:scale-105 transition-transform duration-200"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-blue-900 shadow-xl"
                    >
                      📞 Schedule a Visit
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
};

export default Home;
