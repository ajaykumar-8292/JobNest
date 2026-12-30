
import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

function Jobs() {
  const [searchParams] = useSearchParams();

  const [keyword, setKeyword] = useState(
    searchParams.get("keyword") || ""
  );

  const [location, setLocation] = useState(
    searchParams.get("location") || ""
  );

  const [category, setCategory] = useState(
    searchParams.get("category") || "All Categories"
  );

  const [jobType, setJobType] = useState("All Types");

  // Sample Job Data
  const jobs = [
    {
      id: 1,
      company: "Google",
      logo: "G",
      title: "Frontend Developer",
      category: "IT & Software",
      location: "Bangalore",
      salary: "₹6 - 12 LPA",
      experience: "1-3 Years",
      type: "Full Time",
      color: "bg-blue-100 text-blue-600",
      description: "Build modern and responsive web applications using React."
    },
    {
      id: 2,
      company: "Microsoft",
      logo: "M",
      title: "React Developer",
      category: "IT & Software",
      location: "Hyderabad",
      salary: "₹5 - 10 LPA",
      experience: "0-2 Years",
      type: "Full Time",
      color: "bg-orange-100 text-orange-600",
      description: "Develop interactive interfaces with React and JavaScript."
    },
    {
      id: 3,
      company: "Amazon",
      logo: "A",
      title: "Backend Developer",
      category: "IT & Software",
      location: "Remote",
      salary: "₹7 - 14 LPA",
      experience: "2-4 Years",
      type: "Remote",
      color: "bg-yellow-100 text-yellow-700",
      description: "Work on backend APIs and scalable server applications."
    },
    {
      id: 4,
      company: "Infosys",
      logo: "I",
      title: "Software Engineer",
      category: "IT & Software",
      location: "Pune",
      salary: "₹3 - 6 LPA",
      experience: "Fresher",
      type: "Full Time",
      color: "bg-indigo-100 text-indigo-600",
      description: "Work with development teams on software projects."
    },
    {
      id: 5,
      company: "Deloitte",
      logo: "D",
      title: "Digital Marketing Executive",
      category: "Marketing",
      location: "Delhi",
      salary: "₹3 - 5 LPA",
      experience: "0-2 Years",
      type: "Full Time",
      color: "bg-green-100 text-green-600",
      description: "Manage digital campaigns and marketing strategies."
    },
    {
      id: 6,
      company: "Accenture",
      logo: "A",
      title: "Data Analyst",
      category: "Data Science",
      location: "Mumbai",
      salary: "₹4 - 8 LPA",
      experience: "1-3 Years",
      type: "Hybrid",
      color: "bg-purple-100 text-purple-600",
      description: "Analyze business data and prepare useful reports."
    },
    {
      id: 7,
      company: "Adobe",
      logo: "A",
      title: "UI UX Designer",
      category: "Design",
      location: "Noida",
      salary: "₹4 - 7 LPA",
      experience: "1-2 Years",
      type: "Remote",
      color: "bg-red-100 text-red-600",
      description: "Design user-friendly digital products and interfaces."
    },
    {
      id: 8,
      company: "TCS",
      logo: "T",
      title: "Finance Executive",
      category: "Finance",
      location: "Patna",
      salary: "₹2.5 - 4 LPA",
      experience: "Fresher",
      type: "Full Time",
      color: "bg-blue-100 text-blue-700",
      description: "Support financial operations and reporting activities."
    }
  ];

  // Filter Jobs
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const searchText = keyword.toLowerCase().trim();
      const searchLocation = location.toLowerCase().trim();

      const matchesKeyword =
        !searchText ||
        job.title.toLowerCase().includes(searchText) ||
        job.company.toLowerCase().includes(searchText) ||
        job.category.toLowerCase().includes(searchText);

      const matchesLocation =
        !searchLocation ||
        job.location.toLowerCase().includes(searchLocation);

      const matchesCategory =
        category === "All Categories" ||
        job.category === category;

      const matchesType =
        jobType === "All Types" ||
        job.type === jobType;

      return (
        matchesKeyword &&
        matchesLocation &&
        matchesCategory &&
        matchesType
      );
    });
  }, [keyword, location, category, jobType]);

  const clearFilters = () => {
    setKeyword("");
    setLocation("");
    setCategory("All Categories");
    setJobType("All Types");
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 px-5 py-16 text-center text-white">

        <p className="font-semibold uppercase tracking-widest text-blue-200">
          Explore Opportunities
        </p>

        <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">
          Find Your Dream Job
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-blue-100">
          Discover exciting career opportunities and take the next
          step towards your professional future.
        </p>

      </section>

      {/* SEARCH SECTION */}
      <section className="mx-auto -mt-7 max-w-7xl px-5">

        <div className="grid gap-4 rounded-2xl bg-white p-5 shadow-xl md:grid-cols-3">

          <input
            type="text"
            placeholder="Search job title or company..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="rounded-lg border border-gray-200 px-4 py-4 outline-none focus:border-blue-500"
          />

          <input
            type="text"
            placeholder="Enter city or location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-lg border border-gray-200 px-4 py-4 outline-none focus:border-blue-500"
          />

          <button
            onClick={() => {}}
            className="rounded-lg bg-blue-600 px-6 py-4 font-bold text-white hover:bg-blue-700"
          >
            Search Jobs
          </button>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-4">

        {/* FILTER SIDEBAR */}
        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              Filters
            </h2>

            <button
              onClick={clearFilters}
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              Clear All
            </button>
          </div>

          {/* Category */}
          <div className="mt-8">
            <label className="mb-3 block font-bold text-gray-800">
              Job Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-3 outline-none focus:border-blue-500"
            >
              <option>All Categories</option>
              <option>IT & Software</option>
              <option>Data Science</option>
              <option>Marketing</option>
              <option>Design</option>
              <option>Finance</option>
            </select>
          </div>

          {/* Job Type */}
          <div className="mt-8">
            <label className="mb-3 block font-bold text-gray-800">
              Job Type
            </label>

            <div className="space-y-4">
              {["All Types", "Full Time", "Remote", "Hybrid"].map((type) => (
                <label
                  key={type}
                  className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
                >
                  <input
                    type="radio"
                    name="jobType"
                    checked={jobType === type}
                    onChange={() => setJobType(type)}
                    className="h-4 w-4 accent-blue-600"
                  />
                  {type}
                </label>
              ))}
            </div>
          </div>

        </aside>

        {/* JOB LIST */}
        <div className="lg:col-span-3">

          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-2xl font-extrabold text-gray-900">
                Available Jobs
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Showing {filteredJobs.length} of {jobs.length} sample jobs
              </p>
            </div>

            <span className="text-sm font-medium text-gray-500">
              Latest Opportunities
            </span>

          </div>

          {/* Job Cards */}
          <div className="space-y-5">

            {filteredJobs.length > 0 ? (

              filteredJobs.map((job) => (

                <div
                  key={job.id}
                  className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-blue-400 hover:shadow-lg"
                >

                  <div className="flex flex-col justify-between gap-5 sm:flex-row">

                    <div className="flex gap-4">

                      <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl font-extrabold ${job.color}`}>
                        {job.logo}
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {job.title}
                        </h3>

                        <p className="mt-1 text-sm font-medium text-gray-500">
                          {job.company}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-600">

                          <span className="rounded-md bg-gray-100 px-3 py-2">
                            📍 {job.location}
                          </span>

                          <span className="rounded-md bg-gray-100 px-3 py-2">
                            💼 {job.experience}
                          </span>

                          <span className="rounded-md bg-blue-50 px-3 py-2 text-blue-600">
                            {job.type}
                          </span>

                        </div>
                      </div>

                    </div>

                    <div className="sm:text-right">
                      <p className="text-lg font-extrabold text-blue-600">
                        {job.salary}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Per Year
                      </p>
                    </div>

                  </div>

                  <p className="mt-5 text-sm leading-6 text-gray-500">
                    {job.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-5">

                    <span className="text-xs font-semibold text-gray-500">
                      {job.category}
                    </span>

                    <Link
                      to="/login"
                      className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                    >
                      Apply Now →
                    </Link>

                  </div>

                </div>

              ))

            ) : (

              <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
                <div className="text-5xl">🔍</div>

                <h3 className="mt-5 text-xl font-bold text-gray-900">
                  No Jobs Found
                </h3>

                <p className="mt-3 text-gray-500">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700"
                >
                  Clear Filters
                </button>
              </div>

            )}

          </div>

        </div>

      </section>

    </div>
  );
}

export default Jobs;
