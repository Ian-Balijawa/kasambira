import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Section from '../components/ui/Section';
import { admissionsInfo, classStructure } from '../data/schoolData';

const Admissions = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Admissions</h1>
            <p className="text-xl text-gray-100">
              Join our family and give your child the gift of quality education
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
              Welcome to Kasambira Primary School
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              We are excited that you are considering Kasambira Primary School for your child's
              education. Our admission process is designed to be straightforward and transparent.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We welcome students from Baby Class through Primary 7 and maintain an inclusive
              environment that celebrates diversity while upholding our core values.
            </p>
          </div>
        </div>
      </Section>

      {/* Admission Process */}
      <Section background="gradient" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Admission Process</h2>
            <p className="text-gray-600">Follow these simple steps to enroll your child</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {admissionsInfo.process.map((step) => (
              <div key={step.step}>
                <Card hover className="h-full">
                  <div className="flex items-start mb-4">
                    <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0 mr-4">
                      {step.step}
                    </div>
                    <h3 className="text-lg font-bold text-blue-900 pt-2">{step.title}</h3>
                  </div>
                  <p className="text-gray-700">{step.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Admission Requirements */}
      <Section background="white" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Admission Requirements
            </h2>
            <p className="text-gray-600">Documents and information needed for application</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* General Requirements */}
            <div>
              <Card className="h-full">
                <div className="flex items-center mb-6">
                  <div className="text-4xl mr-4">📋</div>
                  <h3 className="text-2xl font-bold text-blue-900">General Requirements</h3>
                </div>
                <ul className="space-y-3">
                  {admissionsInfo.requirements.general.map((req, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-600 mr-3 text-xl flex-shrink-0">✓</span>
                      <span className="text-gray-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* Age Requirements */}
            <div>
              <Card className="h-full">
                <div className="flex items-center mb-6">
                  <div className="text-4xl mr-4">👶</div>
                  <h3 className="text-2xl font-bold text-blue-900">Age Requirements</h3>
                </div>
                <div className="space-y-3">
                  {admissionsInfo.requirements.ageRequirements.map((req, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-2 border-b last:border-b-0"
                    >
                      <span className="font-semibold text-blue-900">{req.level}</span>
                      <span className="text-gray-700">{req.age}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Section>

      {/* Available Spaces */}
      <Section background="blue" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Current Enrollment by Class
            </h2>
            <p className="text-gray-600">
              Class sizes and available spaces for the current academic year
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Nursery Section */}
            <div>
              <Card>
                <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center">
                  <span className="text-2xl mr-2">🧸</span>
                  Nursery Section
                </h3>
                <div className="space-y-3">
                  {classStructure
                    .filter((cls) => cls.section === 'Nursery')
                    .map((cls) => (
                      <div
                        key={cls.level}
                        className="flex justify-between items-center py-2 px-3 bg-blue-50 rounded-lg"
                      >
                        <span className="font-semibold text-gray-900">{cls.level}</span>
                        <div className="text-right">
                          <span className="text-blue-900 font-bold">{cls.enrollment}</span>
                          <span className="text-gray-600 text-sm ml-1">students</span>
                        </div>
                      </div>
                    ))}
                </div>
              </Card>
            </div>

            {/* Primary Section */}
            <div>
              <Card>
                <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center">
                  <span className="text-2xl mr-2">📚</span>
                  Primary Section
                </h3>
                <div className="space-y-2">
                  {classStructure
                    .filter((cls) => cls.section === 'Primary')
                    .map((cls) => (
                      <div
                        key={cls.level}
                        className="flex justify-between items-center py-2 px-3 bg-blue-50 rounded-lg"
                      >
                        <span className="font-semibold text-gray-900">{cls.level}</span>
                        <div className="text-right">
                          <span className="text-blue-900 font-bold">{cls.enrollment}</span>
                          <span className="text-gray-600 text-sm ml-1">students</span>
                        </div>
                      </div>
                    ))}
                </div>
              </Card>
            </div>
          </div>

          <div className="mt-8">
            <Card className="bg-blue-900">
              <p className="text-lg">
                <span className="font-bold">Note:</span> Limited spaces available in some classes.
                Early application is encouraged to secure your child's place.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* Fee Structure */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Fee Structure & Payment
            </h2>
            <p className="text-gray-600">Affordable fees with flexible payment options</p>
          </div>

          <Card className="mb-8">
            <div className="text-center mb-6">
              <div className="inline-block bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg">
                <p className="font-semibold">{admissionsInfo.feeStructure.note}</p>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-xl font-bold text-blue-900 mb-4">Payment Methods</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {admissionsInfo.feeStructure.paymentMethods.map((method, index) => (
                  <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-green-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-700">{method}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <div>
            <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center">
              <h3 className="text-2xl font-bold mb-3">Need Fee Information?</h3>
              <p className="mb-6">
                Contact our administration office for detailed fee structure and payment plans
              </p>
              <Link to="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-blue-900"
                >
                  Contact Administration
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </Section>

      {/* Download Application Form */}
      <Section background="gradient" padding="lg" id="application-form">
        <div className="max-w-4xl mx-auto">
          <div>
            <Card className="text-center">
              <div className="text-6xl mb-6">📄</div>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
                Download Application Form
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Download our admission application form, fill it out completely, and submit it along
                with the required documents to begin the enrollment process.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="success" size="lg">
                  📥 Download PDF Form
                </Button>
                <Button variant="primary" size="lg">
                  📝 Fill Online Form
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      {/* Important Information */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Important Information
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card hover>
              <div className="text-4xl mb-3">📅</div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Admission Periods</h3>
              <p className="text-gray-700">
                Admissions are open throughout the year. However, we encourage applications before
                the start of each term for smooth transition.
              </p>
            </Card>

            <Card hover>
              <div className="text-4xl mb-3">🏫</div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">School Visits</h3>
              <p className="text-gray-700">
                We welcome parents to schedule a visit to tour our facilities and meet with our
                staff. Contact us to arrange your visit.
              </p>
            </Card>

            <Card hover>
              <div className="text-4xl mb-3">📞</div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Admissions Office</h3>
              <p className="text-gray-700">
                Our admissions office is open Monday to Friday (8:00 AM - 5:00 PM) and Saturday
                (8:00 AM - 1:00 PM) to assist with inquiries.
              </p>
            </Card>

            <Card hover>
              <div className="text-4xl mb-3">✅</div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Application Status</h3>
              <p className="text-gray-700">
                Application decisions are typically communicated within 5-7 working days after
                submission of complete documentation.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section background="gray" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600">Common questions about our admission process</p>
          </div>

          <div className="space-y-4">
            <Card hover>
              <h3 className="text-lg font-bold text-blue-900 mb-2">
                When can I apply for admission?
              </h3>
              <p className="text-gray-700">
                Applications are accepted year-round. However, for the best class placement, we
                recommend applying at least one month before the intended start date.
              </p>
            </Card>

            <Card hover>
              <h3 className="text-lg font-bold text-blue-900 mb-2">
                Is there an entrance examination?
              </h3>
              <p className="text-gray-700">
                For primary classes (P.1 - P.7), a simple assessment may be conducted to determine
                the appropriate class placement. Nursery classes do not require testing.
              </p>
            </Card>

            <Card hover>
              <h3 className="text-lg font-bold text-blue-900 mb-2">
                Can I transfer my child from another school?
              </h3>
              <p className="text-gray-700">
                Yes, we accept transfer students. Please provide the previous school's report card
                and a transfer letter as part of your application.
              </p>
            </Card>

            <Card hover>
              <h3 className="text-lg font-bold text-blue-900 mb-2">
                What if my child has special needs?
              </h3>
              <p className="text-gray-700">
                We welcome children with diverse needs. Please discuss your child's specific
                requirements with our admissions office so we can determine how best to support
                them.
              </p>
            </Card>

            <Card hover>
              <h3 className="text-lg font-bold text-blue-900 mb-2">
                Are there scholarships or financial aid available?
              </h3>
              <p className="text-gray-700">
                Please contact our administration office to discuss financial assistance options and
                payment plans that may be available.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-green-600 to-green-700 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Begin?</h2>
            <p className="text-lg mb-8 text-gray-100">
              Take the first step towards your child's bright future. Download the application form
              or contact us for more information.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                size="lg"
                className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-green-600"
              >
                📥 Download Application
              </Button>
              <Link to="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-green-600"
                >
                  📞 Contact Us
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  variant="ghost"
                  size="lg"
                  className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20"
                >
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
};

export default Admissions;
