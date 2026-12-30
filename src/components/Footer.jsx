
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-300">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">

        {/* Company Info */}
        <div>
          <Link to="/" className="text-3xl font-extrabold text-blue-500">
            Job<span className="text-white">Nest</span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
            JobNest helps job seekers discover exciting career opportunities
            and connect with employers to build a successful future.
          </p>

          <div className="mt-6 flex gap-3">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 font-bold text-white transition hover:bg-blue-600">
              f
            </a>

            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 font-bold text-white transition hover:bg-pink-600">
              ig
            </a>

            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 font-bold text-white transition hover:bg-blue-600">
              in
            </a>

            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer"
              aria-label="YouTube"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 font-bold text-white transition hover:bg-red-600">
              ▶
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Quick Links
          </h3>

          <ul className="space-y-4 text-sm">
            <li><Link className="transition hover:text-blue-400" to="/">Home</Link></li>
            <li><Link className="transition hover:text-blue-400" to="/about">About Us</Link></li>
            <li><Link className="transition hover:text-blue-400" to="/jobs">Find Jobs</Link></li>
            <li><Link className="transition hover:text-blue-400" to="/companies">Companies</Link></li>
            <li><Link className="transition hover:text-blue-400" to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Job Categories */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Job Categories
          </h3>

          <ul className="space-y-4 text-sm">
            <li><Link to="/jobs?category=IT" className="transition hover:text-blue-400">IT & Software</Link></li>
            <li><Link to="/jobs?category=Marketing" className="transition hover:text-blue-400">Marketing</Link></li>
            <li><Link to="/jobs?category=Finance" className="transition hover:text-blue-400">Finance & Banking</Link></li>
            <li><Link to="/jobs?category=Design" className="transition hover:text-blue-400">Design</Link></li>
            <li><Link to="/jobs?category=Business" className="transition hover:text-blue-400">Business</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Contact Us
          </h3>

          <ul className="space-y-5 text-sm">
            <li className="flex items-start gap-3">
              <span className="text-xl text-blue-400">📍</span>
              <span>India</span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-xl text-blue-400">✉</span>
              <a href="mailto:support@jobnest.com" className="hover:text-blue-400">
                support@jobnest.com
              </a>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-xl text-blue-400">☎</span>
              <a href="tel:+911234567890" className="hover:text-blue-400">
                +91 12345 67890
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Newsletter */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-8 md:flex-row">

          <div>
            <h3 className="text-lg font-bold text-white">
              Subscribe to Job Updates
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Stay updated with the latest career opportunities.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing!");
              e.currentTarget.reset();
            }}
            className="flex w-full max-w-md gap-2"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Subscribe
            </button>
          </form>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center text-sm md:flex-row">

          <p className="text-gray-400">
            © {new Date().getFullYear()} JobNest. All Rights Reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <Link to="/privacy" className="hover:text-blue-400">
              Privacy Policy
            </Link>

            <Link to="/terms" className="hover:text-blue-400">
              Terms & Conditions
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
