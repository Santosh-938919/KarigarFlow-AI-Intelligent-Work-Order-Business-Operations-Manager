import React, { useState } from "react";
import {
  Sparkles,
  Send,
  AlertTriangle,
  Clock,
  CheckCircle,
  Bot,
  Lightbulb,
} from "lucide-react";

const demoOrders = [
  {
    id: "KF-001",
    device: "Samsung Galaxy A54",
    issue: "Display replacement",
    deadline: "Today",
    priority: "High",
    reason: "Customer delivery is due today.",
  },
  {
    id: "KF-002",
    device: "Dell Inspiron Laptop",
    issue: "Battery replacement",
    deadline: "Tomorrow",
    priority: "Medium",
    reason: "Repair should be scheduled before tomorrow.",
  },
  {
    id: "KF-004",
    device: "HP Laptop",
    issue: "Keyboard repair",
    deadline: "In 3 days",
    priority: "Low",
    reason: "More time is available before delivery.",
  },
];

const priorityStyles = {
  High: "bg-red-100 text-red-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-emerald-100 text-emerald-700",
};

export default function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm your KarigarFlow AI demo assistant. Ask about today's priorities or pending repair orders.",
    },
  ]);

  const handleSend = (event) => {
    event.preventDefault();

    if (!question.trim()) return;

    const userQuestion = question.trim();

    setMessages((previous) => [
      ...previous,
      { role: "user", text: userQuestion },
      {
        role: "assistant",
        text: "This is a frontend demonstration. Based on the sample orders, KF-001 has the nearest deadline. Real AI analysis will be connected later.",
      },
    ]);

    setQuestion("");
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-teal-700">
            <Sparkles size={22} />
            <span className="font-semibold">SMART ASSISTANT</span>
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            AI Work Priority Assistant
          </h1>

          <p className="mt-3 max-w-2xl text-slate-600">
            Explore how intelligent recommendations can help repair
            shops organize their daily workload.
          </p>
        </div>

        {/* Overview Cards */}
        <div className="mb-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <AlertTriangle className="mb-4 text-red-500" size={26} />
            <p className="text-sm text-slate-500">High Priority</p>
            <h2 className="mt-2 text-3xl font-bold">1</h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <Clock className="mb-4 text-amber-500" size={26} />
            <p className="text-sm text-slate-500">Medium Priority</p>
            <h2 className="mt-2 text-3xl font-bold">1</h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <CheckCircle className="mb-4 text-emerald-500" size={26} />
            <p className="text-sm text-slate-500">Low Priority</p>
            <h2 className="mt-2 text-3xl font-bold">1</h2>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Priority Recommendations */}
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-slate-900">
              <Lightbulb className="text-teal-600" />
              Suggested Work Priorities
            </h2>

            <div className="space-y-4">
              {demoOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-slate-200 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-semibold text-slate-900">
                      {order.id} - {order.device}
                    </h3>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${priorityStyles[order.priority]}`}
                    >
                      {order.priority}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-600">
                    {order.issue}
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Deadline: {order.deadline}
                  </p>

                  <p className="mt-3 text-sm text-teal-700">
                    {order.reason}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs text-slate-400">
              Sample recommendations only. No AI API is connected yet.
            </p>
          </section>

          {/* Chat Assistant */}
          <section className="flex min-h-[480px] flex-col rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-slate-900">
              <Bot className="text-teal-600" />
              Ask KarigarFlow AI
            </h2>

            <div
              className="mb-5 flex-1 space-y-4 overflow-y-auto rounded-xl bg-slate-50 p-4"
              aria-live="polite"
            >
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`max-w-[90%] rounded-xl p-3 text-sm leading-6 ${
                    message.role === "user"
                      ? "ml-auto bg-teal-500 text-white"
                      : "bg-white text-slate-700 shadow-sm"
                  }`}
                >
                  {message.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleSend} className="flex gap-3">
              <input
                type="text"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask about today's work..."
                aria-label="Ask about today's work"
                className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
              />

              <button
                type="submit"
                aria-label="Send message"
                className="rounded-xl bg-teal-500 px-4 text-white hover:bg-teal-600"
              >
                <Send size={20} />
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}