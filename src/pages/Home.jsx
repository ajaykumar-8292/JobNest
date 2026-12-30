
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const categories = [
    { icon: "💻", name: "IT & Software", jobs: "1,250+ Jobs" },
    { icon: "📊", name: "Data Science", jobs: "850+ Jobs" },
    { icon: "📢", name: "Marketing", jobs: "620+ Jobs" },
    { icon: "💼", name: "Business", jobs: "540+ Jobs" },
    { icon: "🎨", name: "Design", jobs: "420+ Jobs" },
    { icon: "🏦", name: "Finance", jobs: "380+ Jobs" },
  ];

  const jobs = [
    {
      company: "Google",
      logo: "G",
      color: "bg-blue-100 text-blue-600",
      title: "Frontend Developer",
      type: "Full Time",
      location: "Bangalore",
      salary: "₹6 - 12 LPA",
      experience: "1-3 Years",
    },
    {
      company: "Microsoft",
      logo: "M",
      color: "bg-orange-100 text-orange-600",
      title: "React Developer",
      type: "Full Time",
      location: "Hyderabad",
      salary: "₹5 - 10 LPA",
      experience: "0-2 Years",
    },
    {
      company: "Amazon",
      logo: "A",
      color: "bg-yellow-100 text-yellow-700",
      title: "Backend Developer",
      type: "Remote",
      location: "Remote",
      salary: "₹7 - 14 LPA",
      experience: "2-4 Years",
    },
  ];

  const companies = [
    { name: "Google", logo: "G", color: "text-blue-600" },
    { name: "Microsoft", logo: "M", color: "text-orange-600" },
    { name: "Amazon", logo: "A", color: "text-yellow-600" },
    { name: "Infosys", logo: "I", color: "text-blue-700" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();
    if (keyword.trim()) params.set("keyword", keyword);
    if (location.trim()) params.set("location", location);

    window.location.href = `/jobs?${params.toString()}`;
  };

  return (
    <div className="min-h-screen bg-white">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              🚀 Your Career Starts Here
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl">
              Find Your
              <span className="text-blue-600"> Dream Job </span>
              & Build Your Future
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
              Discover thousands of job opportunities from top companies.
              Take the next step towards your dream career with JobNest.
            </p>

            {/* SEARCH FORM */}
            <form
              onSubmit={handleSearch}
              className="mt-9 flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-xl sm:flex-row"
            >
              <input
                type="text"
                placeholder="Job title or keyword"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="min-w-0 flex-1 rounded-lg border border-gray-200 px-4 py-4 outline-none focus:border-blue-500"
              />

              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="min-w-0 flex-1 rounded-lg border border-gray-200 px-4 py-4 outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
              >
                Search Jobs
              </button>
            </form>

            <p className="mt-5 text-sm text-gray-500">
              Popular: Developer, Designer, Marketing, Accountant
            </p>
          </div>

          {/* HERO RIGHT CARD */}
          <div className="relative">
            <div className="rounded-3xl bg-blue-600 p-8 text-white shadow-2xl md:p-12">
              <p className="text-sm font-semibold text-blue-100">
                YOUR CAREER PARTNER
              </p>

              <h2 className="mt-5 text-4xl font-extrabold">
                Unlock New
                <br />
                Opportunities
              </h2>

              <p className="mt-5 leading-7 text-blue-100">
                Connect with leading employers and discover opportunities
                that match your skills and ambitions.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/15 p-5">
                  <h3 className="text-3xl font-bold">10K+</h3>
                  <p className="mt-2 text-sm text-blue-100">Job Seekers</p>
                </div>

                <div className="rounded-xl bg-white/15 p-5">
                  <h3 className="text-3xl font-bold">500+</h3>
                  <p className="mt-2 text-sm text-blue-100">Companies</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 rounded-xl bg-white p-4 shadow-xl">
              <p className="font-bold text-gray-900">⭐ Top Opportunities</p>
              <p className="mt-1 text-sm text-gray-500">
                Your next career move starts here!
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CATEGORIES */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-blue-600">
              Explore Categories
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-4xl">
              Popular Job Categories
            </h2>

            <p className="mt-4 text-gray-500">
              Explore opportunities across different industries.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                to={`/jobs?category=${encodeURIComponent(category.name)}`}
                key={category.name}
                className="group rounded-2xl border border-gray-200 p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{category.icon}</span>
                  <span className="text-2xl text-gray-300 transition group-hover:text-blue-600">
                    →
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm font-medium text-blue-600">
                  {category.jobs}
                </p>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* FEATURED JOBS */}
      <section className="bg-gray-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-bold uppercase tracking-widest text-blue-600">
                Career Opportunities
              </p>

              <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-4xl">
                Featured Jobs
              </h2>

              <p className="mt-3 text-gray-500">
                Explore some popular job opportunities.
              </p>
            </div>

            <Link
              to="/jobs"
              className="font-bold text-blue-600 hover:text-blue-800"
            >
              View All Jobs →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {jobs.map((job) => (
              <div
                key={job.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-xl text-2xl font-extrabold ${job.color}`}>
                    {job.logo}
                  </div>

                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                    {job.type}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {job.title}
                </h3>

                <p className="mt-2 text-gray-500">{job.company}</p>

                <div className="mt-5 flex flex-wrap gap-2 text-sm text-gray-600">
                  <span className="rounded-lg bg-gray-100 px-3 py-2">
                    📍 {job.location}
                  </span>
                  <span className="rounded-lg bg-gray-100 px-3 py-2">
                    💼 {job.experience}
                  </span>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                  <div>
                    <p className="text-lg font-extrabold text-blue-600">
                      {job.salary}
                    </p>
                    <p className="text-xs text-gray-500">Per Year</p>
                  </div>

                  <Link
                    to="/jobs"
                    className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* TOP COMPANIES */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl text-center">

          <p className="font-bold uppercase tracking-widest text-blue-600">
            Our Partners
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-4xl">
            Top Hiring Companies
          </h2>

          <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
            {companies.map((company) => (
              <div
                key={company.name}
                className="rounded-2xl border border-gray-200 p-8 transition hover:border-blue-500 hover:shadow-lg"
              >
                <div className={`text-4xl font-extrabold ${company.color}`}>
                  {company.logo}
                </div>
                <h3 className="mt-4 font-bold text-gray-800">
                  {company.name}
                </h3>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-blue-50 px-5 py-20">
        <div className="mx-auto max-w-7xl text-center">

          <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
            Why Choose JobNest?
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="text-4xl">🎯</div>
              <h3 className="mt-5 text-xl font-bold">Best Opportunities</h3>
              <p className="mt-3 leading-7 text-gray-500">
                Discover job opportunities matching your career goals.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="text-4xl">⚡</div>
              <h3 className="mt-5 text-xl font-bold">Easy Application</h3>
              <p className="mt-3 leading-7 text-gray-500">
                Explore opportunities and apply through a simple process.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="text-4xl">🤝</div>
              <h3 className="mt-5 text-xl font-bold">Career Growth</h3>
              <p className="mt-3 leading-7 text-gray-500">
                Connect with employers and move forward in your career.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-600 px-7 py-16 text-center text-white md:px-16">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Ready to Find Your Dream Job?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">
            Create your profile and explore exciting career opportunities
            with JobNest today.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-blue-600 transition hover:bg-blue-50"
          >
            Get Started Today →
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;
