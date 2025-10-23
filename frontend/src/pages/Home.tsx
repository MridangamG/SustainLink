import { Link } from 'react-router-dom';
import { Globe, Users, TrendingUp, Shield } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            SustainLink
          </h1>
          <p className="text-2xl md:text-3xl font-light mb-4">
            Empowering Collaboration. Accelerating Impact.
          </p>
          <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-3xl mx-auto">
            AI-powered partnership discovery for the Sustainable Development Goals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/find-partners"
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-lg"
            >
              Find Partners
            </Link>
            <Link
              to="/dashboard"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors text-lg"
            >
              Explore Impact
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-textDark mb-12">
            Why Choose SustainLink?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Matching</h3>
              <p className="text-gray-600">
                Smart algorithms find your perfect partners in seconds
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Global Network</h3>
              <p className="text-gray-600">
                Connect with NGOs, startups, and universities worldwide
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-warning rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Track Impact</h3>
              <p className="text-gray-600">
                Visualize partnerships and measure real-world outcomes
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Blockchain Verified</h3>
              <p className="text-gray-600">
                Transparent proof of partnerships on the blockchain
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">156</div>
              <div className="text-gray-600">Partnerships</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-success mb-2">89</div>
              <div className="text-gray-600">Active Projects</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-warning mb-2">47</div>
              <div className="text-gray-600">Organizations</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-danger mb-2">2.3M</div>
              <div className="text-gray-600">People Impacted</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-textDark mb-4">
            Ready to Accelerate Your Impact?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join hundreds of organizations working together on the SDGs
          </p>
          <Link
            to="/register"
            className="inline-block bg-primary text-white px-10 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-lg"
          >
            Register Your Organization
          </Link>
        </div>
      </section>
    </div>
  );
}
