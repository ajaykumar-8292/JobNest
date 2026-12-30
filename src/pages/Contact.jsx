
import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-16 px-6 text-center">
        <p className="text-blue-200 font-semibold uppercase tracking-widest mb-3">
          Get In Touch
        </p>

        <h1 className="text-4xl md:text-5xl font-bold mb-5">
          Contact Us
        </h1>

        <p className="text-blue-100 max-w-2xl mx-auto text-lg">
          Have a question or need help? Our team is here to assist you.
          Send us a message and we will be happy to help.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Contact Information */}
          <div className="bg-blue-700 text-white rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4">
              Contact Information
            </h2>

            <p className="text-blue-100 mb-10 leading-7">
              Feel free to contact us. We are always ready to help you
              with your career-related questions.
            </p>

            <div className="space-y-8">

              <div className="flex gap-4 items-start">
                <span className="text-2xl">📧</span>
                <div>
                  <h3 className="font-semibold mb-1">Email Address</h3>
                  <p className="text-blue-100 text-sm">
                    support@jobnest.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="text-2xl">📞</span>
                <div>
                  <h3 className="font-semibold mb-1">Phone Number</h3>
                  <p className="text-blue-100 text-sm">
                    +91 8292733112
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="text-2xl">📍</span>
                <div>
                  <h3 className="font-semibold mb-1">Office Address</h3>
                  <p className="text-blue-100 text-sm">
                    New Jaganpura Patna
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="text-2xl">⏰</span>
                <div>
                  <h3 className="font-semibold mb-1">Working Hours</h3>
                  <p className="text-blue-100 text-sm">
                    Monday - Saturday
                    <br />
                    9:00 AM - 6:00 PM
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-8 md:p-10">

            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Send Us a Message
            </h2>

            <p className="text-gray-500 mb-8">
              Fill out the form below to get in touch with our team.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Subject *
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter subject"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Write your message here..."
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300"
              >
                Send Message →
              </button>

            </form>
          </div>

        </div>
      </section>

      {/* Bottom Section */}
      <section className="bg-white py-12 px-6 text-center">
        <h2 className="text-2xl font-bold mb-3">
          We Are Here to Help!
        </h2>

        <p className="text-gray-600 max-w-xl mx-auto">
          Whether you are looking for a job or exploring career
          opportunities, JobNest is here to support your journey.
        </p>
      </section>

    </div>
  );
}

export default Contact;
