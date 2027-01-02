import React from "react";
import { Link } from "react-router-dom";
import { Wrench, Github, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-10 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 text-xl font-bold text-white">
            <Wrench className="text-teal-400" size={22} />
            KarigarFlow AI
          </div>

          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            Helping local repair businesses manage jobs, employees,
            and daily operations with greater clarity.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-white">Quick Links</h3>

          <div className="mt-4 flex flex-col gap-3 text-sm">
            <Link to="/" className="hover:text-teal-400">Home</Link>
            <Link to="/dashboard" className="hover:text-teal-400">Dashboard</Link>
            <Link to="/orders" className="hover:text-teal-400">Work Orders</Link>
            <Link to="/ai" className="hover:text-teal-400">AI Assistant</Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-white">Connect</h3>

          <div className="mt-4 flex gap-4">
            <a
              href="https://github.com/Santosh-938919"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-teal-400"
            >
              <Github size={22} />
            </a>

            <a
              href="mailto:"
              aria-label="Email"
              className="hover:text-teal-400"
            >
              <Mail size={22} />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} KarigarFlow AI. All rights reserved.
      </div>
    </footer>
  );
}