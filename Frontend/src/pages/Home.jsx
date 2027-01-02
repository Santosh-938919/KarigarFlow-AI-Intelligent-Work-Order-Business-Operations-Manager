import React from "react";
import {
  ClipboardList,
  Users,
  BarChart3,
  Sparkles,
} from "lucide-react";

import Hero from "../components/Hero";
import Card from "../components/Card";

const features = [
  {
    title: "Work Order Management",
    description:
      "Organize repair requests, monitor job status, and track promised delivery dates.",
    icon: ClipboardList,
    action: "Explore Orders",
    to: "/orders",
  },
  {
    title: "Employee Task Assignment",
    description:
      "Assign repair jobs to staff and keep daily responsibilities organized.",
    icon: Users,
    action: "View Dashboard",
    to: "/dashboard",
  },
  {
    title: "Business Dashboard",
    description:
      "Get a clear overview of pending repairs, completed jobs, and daily workload.",
    icon: BarChart3,
    action: "Open Dashboard",
    to: "/dashboard",
  },
  {
    title: "AI Priority Assistant",
    description:
      "Get intelligent suggestions about which repair jobs should be handled first.",
    icon: Sparkles,
    action: "Explore AI",
    to: "/ai",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-semibold text-teal-700">
              CORE FEATURES
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Everything Your Repair Shop Needs
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              One organized workspace for managing customers,
              repair jobs, employees, and daily priorities.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}