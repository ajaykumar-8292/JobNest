
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Companies() {
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("All Industries");

  const companies = [
    {
      id: 1,
      name: "Google",
      logo: "G",
      industry: "IT & Software",
      location: "Bangalore",
      jobs: 45,
      employees: "100K+",
      color: "bg-blue-100 text-blue-600",
      description: "Building innovative technology products and digital solutions."
    },
    {
      id: 2,
      name: "Microsoft",
      logo: "M",
      industry: "IT & Software",
      location: "Hyderabad",
      jobs: 38,
      employees: "200K+",
      color: "bg-orange-100 text-orange-600",
      description: "Empowering people and organizations through technology."
    },
    {
      id: 3,
      name: "Amazon",
      logo: "A",
      industry: "E-Commerce",
      location: "Bangalore",
      jobs: 52,
      employees: "1M+",
      color: "bg-yellow-100 text-yellow-700",
      description: "Customer-focused company delivering digital services."
    },
    {
      id: 4,
      name: "Infosys",
      logo: "I",
      industry: "IT & Software",
      location: "Pune",
      jobs: 65,
      employees: "300K+",
      color: "bg-indigo-100 text-indigo-600",
      description: "Global technology consulting and IT services company."
    },
    {
      id: 5,
      name: "TCS",
      logo: "T",
      industry: "IT & Software",
      location: "Mumbai",
      jobs: 70,
      employees: "600K+",
      color: "bg-cyan-100 text-cyan-700",
      description: "Helping businesses transform with technology and innovation."
    },
    {
      id: 6,
      name: "Deloitte",
      logo: "D",
      industry: "Finance",
      location: "Delhi",
      jobs: 32,
      employees: "450K+",
      color: "bg-green-100 text-green-600",
      description: "Providing consulting, audit and professional services."
    },
    {
      id: 7,
      name: "Adobe",
      logo: "A",
      industry: "Design",
      location: "Noida",
      jobs: 25,
      employees: "30K+",
      color: "bg-red-100 text-red-600",
      description: "Creating digital experiences through creative software."
    },
    {
      id: 8,
      name: "Accenture",
      logo: "A",
      industry: "Consulting",
      location: "Mumbai",
      jobs: 48,
      employees: "700K+",
      color: "bg-purple-100 text-purple-600",
      description: "Delivering technology and business transformation services."
    },
  ];

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(search.toLowerCase()) ||
      company.industry.toLowerCase().includes(search.toLowerCase());

    const matchesIndustry =
      industry === "All Industries" ||
      company.industry === industry;

    return matchesSearch && matchesIndustry;
  });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 px-5 py-20 text-center text-white">

        <p className="font-semibold uppercase tracking-widest text-blue-200">
          Explore Top Employers
        </p>

        <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">
          Discover Top Companies
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
          Explore leading companies, discover their work culture
          and find exciting career opportunities.
        </p>

      </section>

      {/* SEARCH */}
      <section className="mx-auto -mt-8 max-w-6xl px-5">

        <div className="grid gap-4 rounded-2xl bg-white p-5 shadow-xl md:grid-cols-2">

          <input
            type="text"
            placeholder="Search company name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-gray-200 px-5 py-4 outline-none focus:border-blue-500"
          />

          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="rounded-lg border border-gray-200 px-5 py-4 outline-none focus:border-blue-500"
          >
            <option>All Industries</option>
            <option>IT & Software</option>
            <option>E-Commerce</option>
            <option>Finance</option>
            <option>Design</option>
            <option>Consulting</option>
          </select>

        </div>
      </section>

      {/* COMPANY SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-16">

        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>
            <p className="font-bold uppercase tracking-widest text-blue-600">
              Our Employers
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-900">
              Featured Companies
            </h2>

            <p className="mt-3 text-gray-500">
              Explore companies and their career opportunities.
            </p>
          </div>

          <span className="font-semibold text-gray-500">
            {filteredCompanies.length} Companies Found
          </span>

        </div>

        {/* COMPANY CARDS */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {filteredCompanies.length > 0 ? (

            filteredCompanies.map((company) => (

              <div
                key={company.id}
                className="group rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400 hover:shadow-xl"
              >

                {/* Logo and Name */}
                <div className="flex items-center gap-4">

                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl font-extrabold ${company.color}`}>
                    {company.logo}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {company.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {company.industry}
                    </p>
                  </div>

                </div>

                {/* Description */}
                <p className="mt-6 min-h-12 text-sm leading-6 text-gray-500">
                  {company.description}
                </p>

                {/* Company Details */}
                <div className="mt-6 space-y-4 border-t border-gray-100 pt-5">

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">📍 Location</span>
                    <span className="font-semibold text-gray-800">
                      {company.location}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">👥 Employees</span>
                    <span className="font-semibold text-gray-800">
                      {company.employees}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">💼 Open Jobs</span>
                    <span className="font-bold text-blue-600">
                      {company.jobs} Jobs
                    </span>
                  </div>

                </div>

                {/* Button */}
                <Link
                  to={`/jobs?company=${encodeURIComponent(company.name)}`}
                  className="mt-7 block rounded-lg bg-blue-600 px-5 py-3 text-center font-bold text-white transition hover:bg-blue-700"
                >
                  View Jobs →
                </Link>

              </div>

            ))

          ) : (

            <div className="col-span-full rounded-2xl bg-white p-12 text-center">

              <div className="text-5xl">🏢</div>

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                No Companies Found
              </h3>

              <p className="mt-3 text-gray-500">
                Try another company name or industry.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setIndustry("All Industries");
                }}
                className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-bold text-white"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

      </section>

      {/* CTA SECTION */}
      <section className="px-5 pb-20">

        <div className="mx-auto max-w-6xl rounded-3xl bg-blue-600 px-7 py-16 text-center text-white">

          <h2 className="text-3xl font-extrabold md:text-4xl">
            Are You an Employer?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">
            Connect with talented professionals and find the
            right candidates for your company.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-blue-600 hover:bg-blue-50"
          >
            Join JobNest →
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Companies;
