import React from "react";
import {
  ClipboardList,
  Clock,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

const stats = [
  {
    title: "Total Orders",
    value: "24",
    icon: ClipboardList,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    title: "Pending Orders",
    value: "8",
    icon: Clock,
    color: "text-amber-600",
    bg: "bg-amber-100",
  },
  {
    title: "Completed Orders",
    value: "12",
    icon: CheckCircle,
    color: "text-emerald-600",
    bg: "bg-emerald-100",
  },
  {
    title: "Overdue Orders",
    value: "4",
    icon: AlertTriangle,
    color: "text-red-600",
    bg: "bg-red-100",
  },
];

const recentOrders = [
  {
    id: "KF-001",
    customer: "Rahul Sharma",
    device: "Samsung Galaxy A54",
    status: "Pending",
  },
  {
    id: "KF-002",
    customer: "Amit Verma",
    device: "Dell Laptop",
    status: "In Progress",
  },
  {
    id: "KF-003",
    customer: "Priya Singh",
    device: "iPhone 13",
    status: "Completed",
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900">
            Business Dashboard
          </h1>

          <p className="mt-2 text-slate-600">
            Monitor your repair shop operations in one place.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className={`inline-flex rounded-xl p-3 ${stat.bg}`}>
                <stat.icon className={stat.color} size={24} />
              </div>

              <p className="mt-5 text-sm text-slate-500">
                {stat.title}
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {stat.value}
              </h2>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold text-slate-900">
            Recent Work Orders
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b bg-slate-50 text-sm text-slate-600">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Device</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b text-sm">
                    <td className="p-4 font-medium">{order.id}</td>
                    <td className="p-4">{order.customer}</td>
                    <td className="p-4">{order.device}</td>
                    <td className="p-4">{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}