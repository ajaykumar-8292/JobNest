
import React from "react";
import { Link } from "react-router-dom";

function About() {
  const features = [
    {
      icon: "🎯",
      title: "Our Mission",
      description:
        "Our mission is to connect talented job seekers with the right career opportunities and help companies find the best candidates.",
    },
    {
      icon: "🚀",
      title: "Our Vision",
      description:
        "Our vision is to make job searching simple, transparent, and accessible for everyone.",
    },
    {
      icon: "🤝",
      title: "Our Values",
      description:
        "We believe in trust, transparency, innovation, and creating opportunities for professional growth.",
    },
  ];

  const benefits = [
    "Easy job search experience",
    "Explore different companies",
    "Discover career opportunities",
    "Simple and user-friendly platform",
  ];

  return (
    <div className="bg-white text-gray-800">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-blue-200 font-semibold uppercase tracking-widest mb-3">
            About JobNest
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Building Better Careers,
            <br />
            Creating Better Futures
          </h1>

          <p className="text-blue-100 text-lg max-w-2xl mx-auto leading-relaxed">
            JobNest is a job portal platform designed to help job seekers
            discover career opportunities and connect with companies.
          </p>

          <Link
            to="/jobs"
            className="inline-block mt-8 bg-white text-blue-700 px-7 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Explore Jobs
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-blue-600 font-semibold mb-3">
              WHO WE ARE
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Welcome to JobNest
            </h2>

            <p className="text-gray-600 leading-7 mb-4">
              JobNest is created to make the job searching process easier
              for students, freshers, and experienced professionals.
            </p>

            <p className="text-gray-600 leading-7 mb-6">
              Our platform helps users explore job categories, discover
              companies, and find opportunities according to their skills
              and career goals.
            </p>

            <Link
              to="/companies"
              className="text-blue-600 font-semibold hover:text-blue-800"
            >
              Explore Companies →
            </Link>
          </div>

          <div className="bg-blue-50 rounded-2xl p-8 md:p-12 text-center">
            <div className="text-7xl mb-5">💼</div>
            <h3 className="text-2xl font-bold text-blue-900 mb-3">
              Your Career Starts Here
            </h3>
            <p className="text-gray-600 leading-7">
              Discover opportunities, build your future, and take the next
              step in your professional journey with JobNest.
            </p>
          </div>

        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-blue-600 font-semibold mb-2">
              WHAT DRIVES US
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Our Mission, Vision & Values
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition"
              >
                <div className="text-4xl mb-5">{item.icon}</div>
                <h3 className="text-xl font-bold mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div className="bg-gradient-to-br from-blue-600 to-indigo-800 text-white rounded-2xl p-10">
            <h2 className="text-3xl font-bold mb-5">
              Why Choose JobNest?
            </h2>
            <p className="text-blue-100 leading-7">
              We aim to provide a simple platform where job seekers can
              explore career options and take confident steps towards
              their professional goals.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-7">
              What We Offer
            </h2>

            <div className="space-y-5">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="bg-green-100 text-green-700 rounded-full w-7 h-7 flex items-center justify-center font-bold">
                    ✓
                  </span>
                  <p className="text-gray-700 font-medium">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-700 py-16 px-6 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Ready to Find Your Next Opportunity?
          </h2>

          <p className="text-blue-100 mb-8">
            Explore job opportunities and take the next step towards
            your dream career.
          </p>

          <Link
            to="/jobs"
            className="inline-block bg-white text-blue-700 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition"
          >
            Find Jobs Now
          </Link>
        </div>
      </section>

    </div>
  );
}

export default About;
