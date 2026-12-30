import React, { useState } from "react";
import {
  Search,
  Plus,
  ClipboardList,
  Clock,
  CheckCircle,
  Wrench,
} from "lucide-react";

const initialOrders = [
  {
    id: "KF-001",
    customer: "Rahul Sharma",
    device: "Samsung Galaxy A54",
    issue: "Display replacement",
    date: "2026-12-28",
    status: "Pending",
  },
  {
    id: "KF-002",
    customer: "Amit Verma",
    device: "Dell Inspiron Laptop",
    issue: "Battery replacement",
    date: "2026-12-29",
    status: "In Progress",
  },
  {
    id: "KF-003",
    customer: "Priya Singh",
    device: "iPhone 13",
    issue: "Charging issue",
    date: "2026-12-30",
    status: "Completed",
  },
  {
    id: "KF-004",
    customer: "Neha Gupta",
    device: "HP Laptop",
    issue: "Keyboard repair",
    date: "2026-12-31",
    status: "Pending",
  },
];

const statusStyles = {
  Pending: "bg-amber-100 text-amber-700",
  "In Progress": "bg-blue-100 text-blue-700",
  Completed: "bg-emerald-100 text-emerald-700",
};

export default function WorkOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.device.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || order.status === filter;

    return matchesSearch && matchesFilter;
  });

  const handleAddOrder = () => {
    const customer = window.prompt("Enter customer name:");
    if (!customer?.trim()) return;

    const device = window.prompt("Enter device name:");
    if (!device?.trim()) return;

    const issue = window.prompt("Enter repair issue:");
    if (!issue?.trim()) return;

    const nextNumber =
      Math.max(0, ...orders.map((o) => Number(o.id.split("-")[1]) || 0)) + 1;

    const newOrder = {
      id: `KF-${String(nextNumber).padStart(3, "0")}`,
      customer: customer.trim(),
      device: device.trim(),
      issue: issue.trim(),
      date: new Date().toISOString().slice(0, 10),
      status: "Pending",
    };

    setOrders((previous) => [newOrder, ...previous]);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Work Orders
            </h1>

            <p className="mt-2 text-slate-600">
              Manage and track all customer repair requests.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddOrder}
            className="flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 font-semibold text-white transition hover:bg-teal-600"
          >
            <Plus size={19} />
            New Work Order
          </button>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Orders", value: orders.length, icon: ClipboardList },
            {
              label: "Pending",
              value: orders.filter((o) => o.status === "Pending").length,
              icon: Clock,
            },
            {
              label: "In Progress",
              value: orders.filter((o) => o.status === "In Progress").length,
              icon: Wrench,
            },
            {
              label: "Completed",
              value: orders.filter((o) => o.status === "Completed").length,
              icon: CheckCircle,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <item.icon className="mb-4 text-teal-600" size={25} />
              <p className="text-sm text-slate-500">{item.label}</p>
              <h2 className="mt-1 text-3xl font-bold text-slate-900">
                {item.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-3 top-3 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search orders, customers, devices..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-teal-500"
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-teal-500"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {/* Orders Table */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-slate-100 text-sm text-slate-600">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Device</th>
                  <th className="p-4">Issue</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-slate-100 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <td className="p-4 font-semibold text-teal-700">
                      {order.id}
                    </td>
                    <td className="p-4">{order.customer}</td>
                    <td className="p-4">{order.device}</td>
                    <td className="p-4">{order.issue}</td>
                    <td className="p-4">{order.date}</td>
                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredOrders.length === 0 && (
            <div className="p-10 text-center text-slate-500">
              No matching work orders found.
            </div>
          )}
        </div>

        <p className="mt-5 text-sm text-slate-500">
          Demo mode: New orders are stored only while this page remains open.
        </p>
      </div>
    </div>
  );
}