import Card from '../components/ui/Card';
import Section from '../components/ui/Section';
import { leadershipTeam, schoolHistory, schoolInfo, schoolValues } from '../data/schoolData';

const About = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
            <p className="text-xl text-gray-100">
              Discover the story behind Kasambira Primary School and our commitment to excellence
            </p>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <Section background="white" padding="lg">
        <div className="max-w-5xl mx-auto">
          <Card className="bg-gradient-to-br from-gray-50 to-white shadow-xl">
            <div className="text-center mb-8">
              <div className="inline-block bg-blue-100 text-blue-900 px-6 py-2 rounded-full text-sm font-bold mb-4">
                ✨ {schoolInfo.yearsOfExcellence} Years of Excellence
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
                Welcome to {schoolInfo.name}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-left space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-900 rounded-lg flex items-center justify-center text-white text-xl">
                    📍
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">Our Location</h3>
                    <p className="text-gray-700">{schoolInfo.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center text-white text-xl">
                    📅
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">Established</h3>
                    <p className="text-gray-700">{schoolInfo.established}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center text-white text-xl">
                    👨‍🎓
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">Current Students</h3>
                    <p className="text-gray-700">{schoolInfo.currentStudents} students</p>
                  </div>
                </div>
              </div>

              <div className="text-left space-y-4">
                <p className="text-lg text-gray-700 leading-relaxed">
                  Founded on{' '}
                  <span className="font-semibold text-blue-900">{schoolInfo.established}</span>,
                  Kasambira Primary School has been a beacon of quality education in{' '}
                  {schoolInfo.location}. Our journey began with a vision to provide accessible,
                  quality education that transforms lives and builds character.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  From our humble beginning with{' '}
                  <span className="font-semibold text-blue-900">132 students</span> to our current
                  enrollment of{' '}
                  <span className="font-semibold text-green-600">
                    {schoolInfo.currentStudents} students
                  </span>
                  , our growth reflects the trust and confidence the community has placed in us over
                  the past {schoolInfo.yearsOfExcellence} years.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Vision & Mission */}
      <Section background="gradient" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Our Vision & Mission
            </h2>
            <p className="text-gray-600">The driving force behind everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group">
              <Card className="h-full bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mt-16"></div>
                  <div className="relative">
                    <div className="text-5xl mb-6">🎯</div>
                    <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-bold mb-4">
                      OUR VISION
                    </div>
                    <h3 className="text-2xl font-bold mb-6 text-yellow-400">Where We're Going</h3>
                    <div className="h-1 w-20 bg-yellow-400 mb-6"></div>
                    <p className="text-lg leading-relaxed italic text-gray-100">
                      "{schoolInfo.vision}"
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="group">
              <Card className="h-full bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mt-16"></div>
                  <div className="relative">
                    <div className="text-5xl mb-6">🎓</div>
                    <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-bold mb-4">
                      OUR MISSION
                    </div>
                    <h3 className="text-2xl font-bold mb-6 text-yellow-300">What We Do</h3>
                    <div className="h-1 w-20 bg-yellow-300 mb-6"></div>
                    <p className="text-lg leading-relaxed italic text-gray-100">
                      "{schoolInfo.mission}"
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Section>

      {/* School Motto */}
      <Section background="blue" padding="md">
        <div className="max-w-3xl mx-auto">
          <Card className="bg-gradient-to-r from-blue-900 to-purple-900 text-white shadow-2xl text-center">
            <div className="relative overflow-hidden">
              <div className="absolute inset-0 bg-white opacity-5">
                <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full opacity-10 -ml-20 -mt-20"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full opacity-10 -mr-20 -mb-20"></div>
              </div>
              <div className="relative">
                <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-bold mb-6">
                  OUR GUIDING PRINCIPLE
                </div>
                <div className="text-7xl mb-6">🔑</div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Motto</h2>
                <div className="h-1 w-32 bg-yellow-400 mx-auto mb-6"></div>
                <p className="text-3xl md:text-4xl font-bold italic text-yellow-300 leading-relaxed">
                  "{schoolInfo.motto}"
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* School History - Enhanced Story Section */}
      <Section background="white" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Our Story</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A journey of growth, excellence, and commitment to quality education
            </p>
          </div>

          {/* Founding Story - Hero Card */}
          <div className="mb-16">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-l-4 border-blue-900 shadow-lg">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-blue-900 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                    📖
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-blue-900 mb-4">The Beginning</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {schoolHistory.founding.story}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Timeline - Enhanced Design */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-200 via-blue-400 to-blue-600"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {schoolHistory.milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative flex flex-col md:flex-row gap-8 items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content Side */}
                  <div className="w-full md:w-5/12">
                    {index % 2 === 0 ? (
                      <div className="md:text-right">
                        <Card
                          hover
                          className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300"
                        >
                          <div className="space-y-3">
                            <div className="inline-block bg-blue-100 text-blue-900 px-4 py-1 rounded-full text-sm font-bold">
                              Milestone #{index + 1}
                            </div>
                            <h3 className="text-xl font-bold text-blue-900">{milestone.title}</h3>
                            <p className="text-gray-700 leading-relaxed">{milestone.description}</p>
                          </div>
                        </Card>
                      </div>
                    ) : (
                      <Card
                        hover
                        className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300"
                      >
                        <div className="space-y-3">
                          <div className="inline-block bg-green-100 text-green-900 px-4 py-1 rounded-full text-sm font-bold">
                            Milestone #{index + 1}
                          </div>
                          <h3 className="text-xl font-bold text-blue-900">{milestone.title}</h3>
                          <p className="text-gray-700 leading-relaxed">{milestone.description}</p>
                        </div>
                      </Card>
                    )}
                  </div>

                  {/* Year Badge - Center */}
                  <div className="relative z-10 flex-shrink-0 w-full md:w-2/12 flex justify-center">
                    <div className="relative">
                      {/* Outer glow ring */}
                      <div className="absolute inset-0 bg-blue-400 rounded-full blur-lg opacity-30 scale-110"></div>

                      {/* Main badge */}
                      <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white px-6 py-4 rounded-full shadow-xl border-4 border-white">
                        <div className="text-center">
                          <div className="text-2xl font-bold">{milestone.year}</div>
                        </div>
                      </div>

                      {/* Connector dot for mobile */}
                      <div className="md:hidden absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-blue-400 rounded-full"></div>
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-5/12"></div>
                </div>
              ))}
            </div>

            {/* Timeline End Marker */}
            <div className="relative mt-12 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-green-400 rounded-full blur-lg opacity-30 scale-110"></div>
                <div className="relative bg-gradient-to-br from-green-600 to-green-700 text-white p-6 rounded-full shadow-xl border-4 border-white">
                  <div className="text-4xl">🎯</div>
                </div>
              </div>
            </div>

            <div className="text-center mt-6">
              <p className="text-xl font-bold text-blue-900">
                Continuing Our Journey of Excellence
              </p>
              <p className="text-gray-600 mt-2">Building brighter futures, one student at a time</p>
            </div>
          </div>
        </div>
      </Section>

      {/* School Objectives */}
      <Section background="gray" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Our Objectives</h2>
            <p className="text-gray-600">
              Guiding principles that drive our commitment to excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {schoolInfo.objectives.map((objective, index) => (
              <div key={index}>
                <Card hover className="h-full">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-900 text-white rounded-full flex items-center justify-center font-bold mr-4">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 leading-relaxed">{objective}</p>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Core Values */}
      <Section background="white" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Our Core Values</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            The fundamental principles that shape our educational approach and school culture
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {schoolValues.map((value, index) => (
            <div key={index}>
              <Card hover className="h-full text-center">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            </div>
          ))}
        </div>
      </Section>

      {/* Infrastructure */}
      <Section background="blue" padding="lg">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Our Infrastructure
            </h2>
            <p className="text-gray-600">
              Modern facilities on {schoolInfo.landSize} of land designed for optimal learning
            </p>
          </div>

          <Card className="mb-8 bg-gradient-to-br from-white to-blue-50 shadow-xl">
            <div className="flex items-start gap-6 mb-8">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center text-white text-3xl shadow-lg">
                🏫
              </div>
              <div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">World-Class Facilities</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {schoolHistory.infrastructure.description}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {schoolHistory.infrastructure.facilities.map((facility, index) => (
                <div
                  key={index}
                  className="flex items-start bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-green-600 text-lg">✓</span>
                  </div>
                  <span className="text-gray-700 leading-relaxed">{facility}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white shadow-xl">
            <div className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mt-16"></div>
              <div className="relative flex items-start gap-6">
                <div className="flex-shrink-0 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-4xl">
                  🚀
                </div>
                <div>
                  <div className="inline-block bg-yellow-400 text-blue-900 px-4 py-1 rounded-full text-sm font-bold mb-4">
                    LOOKING AHEAD
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Future Plans</h3>
                  <p className="text-lg text-gray-100 leading-relaxed">
                    {schoolHistory.infrastructure.futurePlans}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Leadership Team */}
      <Section background="white" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-blue-100 text-blue-900 px-6 py-2 rounded-full text-sm font-bold mb-4">
              👥 MEET THE TEAM
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Our Leadership Team
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dedicated professionals committed to your child's success and the school's mission of
              excellence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {leadershipTeam.map((member, index) => (
              <div key={index}>
                <Card
                  hover
                  className="text-center group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="relative mb-6">
                    {/* Decorative background circle */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-40 h-40 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-300"></div>
                    </div>
                    {/* Avatar */}
                    <div className="relative w-32 h-32 mx-auto bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-xl group-hover:shadow-2xl transition-shadow duration-300 border-4 border-white">
                      {member.name.charAt(0)}
                    </div>
                    {/* Badge */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2">
                      <div className="bg-green-500 text-white p-2 rounded-full shadow-lg">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8">
                    <h3 className="text-xl font-bold text-blue-900 mb-2 group-hover:text-blue-700 transition-colors duration-300">
                      {member.name}
                    </h3>
                    <div className="inline-block bg-green-100 text-green-800 px-4 py-1 rounded-full text-sm font-semibold mb-4">
                      {member.position}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Growth Statistics */}
      <Section background="gradient" padding="lg">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-green-100 text-green-900 px-6 py-2 rounded-full text-sm font-bold mb-4">
              📈 CONTINUOUS GROWTH
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Our Growth Journey
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A remarkable transformation that reflects our commitment to excellence
            </p>
          </div>

          <Card className="bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white shadow-2xl overflow-hidden">
            <div className="relative">
              {/* Decorative background elements */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -ml-32 -mt-32"></div>
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mb-32"></div>

              <div className="relative">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                  {/* Starting Point */}
                  <div className="text-center group">
                    <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold mb-4">
                      WHERE WE STARTED
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 group-hover:bg-white/20 transition-all duration-300">
                      <div className="text-6xl font-bold mb-3 text-yellow-300">132</div>
                      <p className="text-gray-100 font-semibold">Students</p>
                      <p className="text-sm text-gray-300 mt-2">in 2016</p>
                    </div>
                  </div>

                  {/* Growth Arrow */}
                  <div className="flex items-center justify-center">
                    <div className="bg-white/10 backdrop-blur-sm rounded-full p-6">
                      <svg
                        className="w-16 h-16 text-yellow-300 animate-pulse"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Current Status */}
                  <div className="text-center group">
                    <div className="inline-block bg-yellow-400 text-green-900 px-4 py-2 rounded-full text-xs font-bold mb-4">
                      WHERE WE ARE NOW
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 group-hover:bg-white/20 transition-all duration-300 border-2 border-yellow-400">
                      <div className="text-6xl font-bold mb-3 text-yellow-300">
                        {schoolInfo.currentStudents}
                      </div>
                      <p className="text-gray-100 font-semibold">Students</p>
                      <p className="text-sm text-yellow-300 mt-2 font-bold">Today</p>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="text-3xl mb-2">📚</div>
                    <div className="text-2xl font-bold text-yellow-300">
                      {Math.round(
                        ((parseInt(String(schoolInfo.currentStudents)) - 132) / 132) * 100
                      )}
                      %
                    </div>
                    <p className="text-xs text-gray-300 mt-1">Growth Rate</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="text-3xl mb-2">⭐</div>
                    <div className="text-2xl font-bold text-yellow-300">
                      {schoolInfo.yearsOfExcellence}
                    </div>
                    <p className="text-xs text-gray-300 mt-1">Years Strong</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="text-3xl mb-2">👨‍🏫</div>
                    <div className="text-2xl font-bold text-yellow-300">50+</div>
                    <p className="text-xs text-gray-300 mt-1">Staff Members</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="text-3xl mb-2">🏆</div>
                    <div className="text-2xl font-bold text-yellow-300">100+</div>
                    <p className="text-xs text-gray-300 mt-1">Achievements</p>
                  </div>
                </div>

                {/* Bottom Message */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                  <p className="text-xl md:text-2xl font-bold text-yellow-300 mb-2">
                    A Testament to Excellence
                  </p>
                  <p className="text-lg text-gray-100">
                    Our growth reflects the trust and confidence the community has placed in us —
                    delivering quality education and nurturing future leaders
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
};

export default About;
