import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, ClipboardList } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white">
      <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2 text-sm text-teal-300">
          <Sparkles size={16} />
          Smarter Operations for Local Businesses
        </div>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Manage Every Repair.
          <br />
          <span className="text-teal-400">
            Grow Your Business.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          KarigarFlow AI helps repair shop owners organize work orders,
          assign tasks, track progress, and plan daily operations
          from one intelligent dashboard.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 font-semibold text-white transition hover:bg-teal-600"
          >
            Explore Dashboard
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/orders"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-6 py-3 font-semibold text-slate-200 transition hover:border-teal-400 hover:text-white"
          >
            <ClipboardList size={18} />
            View Work Orders
          </Link>
        </div>
      </div>
    </section>
  );
}