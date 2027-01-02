import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Card({
  title,
  description,
  icon: Icon,
  image,
  action,
  to
}) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {image ? (
        <img
          src={image}
          alt={title}
          className="mb-5 h-40 w-full rounded-xl object-cover"
        />
      ) : Icon ? (
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
          <Icon size={24} />
        </div>
      ) : null}

      <h3 className="text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-600">
        {description}
      </p>

      {action && to && (
        <Link
          to={to}
          className="mt-5 inline-flex items-center gap-1 font-semibold text-teal-700 hover:text-teal-900"
        >
          {action}
          <ArrowUpRight size={16} />
        </Link>
      )}
    </article>
  );
}