import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="text-5xl font-bold text-white">
          KarigarFlow AI
        </h1>

        <p className="text-slate-300 mt-4 text-lg">
          Intelligent Work Order & Business Operations Manager
        </p>

        <button className="mt-8 bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-xl">
          Get Started
        </button>
      </div>
    </div>
  );
}

function Placeholder({ title }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-4 text-slate-400">
        This page is under development.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/dashboard"
          element={<Placeholder title="Dashboard" />}
        />
        <Route
          path="/orders"
          element={<Placeholder title="Work Orders" />}
        />
        <Route
          path="/ai"
          element={<Placeholder title="AI Assistant" />}
        />
        <Route
          path="/login"
          element={<Placeholder title="Login" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;