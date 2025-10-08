import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Section from '../components/ui/Section';
import {
  academicPerformance,
  classStructure,
  curriculum,
  teachingApproach,
} from '../data/schoolData';

const Academics = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Academic Programs</h1>
            <p className="text-xl text-gray-100">
              Excellence in education from Nursery to Primary Seven
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
              Quality Education at Every Level
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              At Kasambira Primary School, we offer a comprehensive educational program from Baby
              Class through Primary 7, designed to build strong foundations and prepare students for
              future success.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our curriculum combines academic excellence with character development, ensuring
              students grow intellectually, socially, and spiritually.
            </p>
          </div>
        </div>
      </Section>

      {/* Class Structure */}
      <Section background="gradient" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Class Structure & Enrollment
            </h2>
            <p className="text-gray-600">Current enrollment across all levels</p>
          </div>

          {/* Nursery Section */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
              <span className="text-3xl mr-3">🧸</span>
              Nursery Section
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {classStructure
                .filter((cls) => cls.section === 'Nursery')
                .map((cls) => (
                  <div key={cls.level}>
                    <Card hover className="text-center">
                      <h4 className="text-xl font-bold text-blue-900 mb-2">{cls.level}</h4>
                      <div className="text-4xl font-bold text-green-600 mb-2">{cls.enrollment}</div>
                      <p className="text-gray-600">Students</p>
                      <p className="text-sm text-gray-500 mt-2">{cls.ageRange}</p>
                    </Card>
                  </div>
                ))}
            </div>
          </div>

          {/* Primary Section */}
          <div>
            <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
              <span className="text-3xl mr-3">📚</span>
              Primary Section
            </h3>
            <div className="grid md:grid-cols-4 gap-4">
              {classStructure
                .filter((cls) => cls.section === 'Primary')
                .map((cls) => (
                  <div key={cls.level}>
                    <Card hover className="text-center">
                      <h4 className="text-lg font-bold text-blue-900 mb-2">{cls.level}</h4>
                      <div className="text-3xl font-bold text-blue-600 mb-1">{cls.enrollment}</div>
                      <p className="text-sm text-gray-600">Students</p>
                      <p className="text-xs text-gray-500 mt-1">{cls.ageRange}</p>
                    </Card>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Curriculum Overview */}
      <Section background="white" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Curriculum Overview
            </h2>
            <p className="text-gray-600">
              Comprehensive subjects and learning approaches at each level
            </p>
          </div>

          <div className="space-y-8">
            {/* Nursery Curriculum */}
            <div>
              <Card>
                <div className="flex items-start">
                  <div className="text-5xl mr-6">🧸</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-blue-900 mb-3">Nursery Education</h3>
                    <p className="text-gray-700 mb-4">{curriculum.nursery.approach}</p>
                    <div className="grid md:grid-cols-3 gap-3">
                      {curriculum.nursery.subjects.map((subject, index) => (
                        <div key={index} className="flex items-center">
                          <span className="text-green-600 mr-2">✓</span>
                          <span className="text-gray-700 text-sm">{subject}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Lower Primary Curriculum */}
            <div>
              <Card>
                <div className="flex items-start">
                  <div className="text-5xl mr-6">📖</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-blue-900 mb-3">
                      Lower Primary ({curriculum.lowerPrimary.levels.join(', ')})
                    </h3>
                    <p className="text-gray-700 mb-4">{curriculum.lowerPrimary.approach}</p>
                    <div className="grid md:grid-cols-3 gap-3">
                      {curriculum.lowerPrimary.subjects.map((subject, index) => (
                        <div key={index} className="flex items-center">
                          <span className="text-green-600 mr-2">✓</span>
                          <span className="text-gray-700 text-sm">{subject}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Upper Primary Curriculum */}
            <div>
              <Card>
                <div className="flex items-start">
                  <div className="text-5xl mr-6">🎓</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-blue-900 mb-3">
                      Upper Primary ({curriculum.upperPrimary.levels.join(', ')})
                    </h3>
                    <p className="text-gray-700 mb-4">{curriculum.upperPrimary.approach}</p>
                    <div className="grid md:grid-cols-3 gap-3">
                      {curriculum.upperPrimary.subjects.map((subject, index) => (
                        <div key={index} className="flex items-center">
                          <span className="text-green-600 mr-2">✓</span>
                          <span className="text-gray-700 text-sm">{subject}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Section>

      {/* Academic Performance */}
      <Section background="gray" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Academic Performance Record
            </h2>
            <p className="text-gray-600">
              Primary Leaving Examination (PLE) results from 2016-2020
            </p>
          </div>

          <Card className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-blue-900 text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Year</th>
                  <th className="px-4 py-3 text-center">Candidates</th>
                  <th className="px-4 py-3 text-center">Division I</th>
                  <th className="px-4 py-3 text-center">Division II</th>
                  <th className="px-4 py-3 text-center">Division III</th>
                  <th className="px-4 py-3 text-center">Division IV</th>
                </tr>
              </thead>
              <tbody>
                {academicPerformance.map((record) => (
                  <tr key={record.year} className="border-b hover:bg-blue-50 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-900">{record.year}</td>
                    <td className="px-4 py-3 text-center font-semibold">{record.candidates}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                        {record.divisions.first}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
                        {record.divisions.second}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-semibold">
                        {record.divisions.third}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full font-semibold">
                        {record.divisions.fourth}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* Performance Highlight */}
          <div className="mt-8">
            <Card className="bg-gradient-to-r from-green-600 to-green-700 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">2020 Highlight</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-4xl font-bold mb-2">71</div>
                  <p className="text-gray-100">Total Candidates</p>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">23</div>
                  <p className="text-gray-100">First Division</p>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">32%</div>
                  <p className="text-gray-100">First Division Rate</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      {/* Teaching Approach */}
      <Section background="blue" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Our Teaching Approach
            </h2>
            <p className="text-gray-600">
              Methods and principles that guide our educational practice
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {teachingApproach.methodology.map((method, index) => (
              <div key={index}>
                <Card hover className="h-full">
                  <h3 className="text-xl font-bold text-blue-900 mb-3">{method.title}</h3>
                  <p className="text-gray-700">{method.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Class Features */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Classroom Excellence
            </h2>
            <p className="text-gray-600">What makes our classrooms special</p>
          </div>

          <Card>
            <div className="grid md:grid-cols-2 gap-4">
              {teachingApproach.classFeatures.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <span className="text-blue-600 mr-3 text-2xl flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-lg">{feature}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gradient" padding="lg">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-blue-900 to-blue-800 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Enroll Your Child?</h2>
            <p className="text-lg mb-8 text-gray-100">
              Give your child access to quality education with proven results. Join our academic
              excellence journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/admissions">
                <Button variant="success" size="lg" className="w-full sm:w-auto">
                  View Admissions Process
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-blue-900"
                >
                  Contact Us for Inquiry
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
};

export default Academics;
