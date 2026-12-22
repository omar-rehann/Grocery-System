"use client"
import { useState } from "react";
import { useShowbranch } from "../../../hooks/project.js";

export default function Store() {
  const [governorate, setGovernorate] = useState("All");
  const [query, setQuery] = useState("");

  const { data } = useShowbranch();
  const branches = data?.data || [];

  const show = (gov, text) => {
    const q = query.trim().toLowerCase();
    return (
      (governorate === "All" || governorate === gov) &&
      (!q || text.toLowerCase().includes(q))
    );
  };

  // Filter button
  const Filter = ({ value, label }) => {
    const active = governorate === value;
    return (
      <button
        onClick={() => setGovernorate(value)}
        className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
          active
            ? "bg-[#16A34A] text-white border-[#16A34A] shadow-md"
            : "bg-white text-gray-600 border-gray-100 shadow-sm hover:shadow-md"
        }`}
      >
        {label || value}
      </button>
    );
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <span className="bg-[#16A34A]/10 text-[#16A34A] text-xs font-semibold px-4 py-2 rounded-full">
            Our Stores
          </span>
          <h2 className="text-3xl font-bold text-gray-800 mt-4 mb-3">
            Find a Branch Near You
          </h2>
          <p className="text-gray-500 text-sm leading-7">
            Pick your governorate to see the address, working hours and
            directions of the nearest branch.
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto mb-6 relative">
          <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by branch, area or address"
            className="w-full bg-white border border-gray-100 shadow-sm rounded-full py-3.5 pl-12 pr-5 text-sm text-gray-700 outline-none focus:border-[#16A34A] focus:shadow-md transition"
          />
        </div>

        {/* Filters (generated from the API data) */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <Filter value="All" label="All branches" />
          {branches.map((e) => (
            <Filter key={e.id} value={e.name} />
          ))}
        </div>

        {/* Branches */}
        <div className="peer grid md:grid-cols-2 gap-3">
          {branches.map((e) => {
            if (!show(e.name, `${e.name} ${e.location}`)) return null;

            const tel = `tel:${String(e.phonenumber).replace(/\s/g, "")}`;

            return (
              <div
                key={e.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Image */}
                <div className="relative h-44 bg-[#16A34A]/10 flex items-center justify-center">
                  <i className="fa-solid fa-store text-[#16A34A] text-4xl"></i>
                  <img
                    src={e.img}
                    alt={e.name}
                    loading="lazy"
                    onError={(ev) => (ev.currentTarget.style.display = "none")}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-base font-bold text-gray-800 mb-4">
                    {e.name}
                  </h3>

                  <ul className="space-y-3 text-sm text-gray-500 leading-6">
                    {/* Location */}
                    <li className="flex gap-3">
                      <i className="fa-solid fa-location-dot text-[#16A34A] mt-1 w-4 text-center"></i>
                      <span>{e.location}</span>
                    </li>

                    {/* Start time - End time side by side */}
                    <li className="flex gap-3">
                      <i className="fa-solid fa-clock text-[#16A34A] mt-1 w-4 text-center"></i>
                      <span>
                        {e.starttime} – {e.endtime}
                      </span>
                    </li>

                    {/* Phone */}
                    <li className="flex gap-3">
                      <i className="fa-solid fa-phone text-[#16A34A] mt-1 w-4 text-center"></i>
                      <a href={tel} className="hover:text-[#16A34A] transition">
                        {e.phonenumber}
                      </a>
                    </li>
                  </ul>

                  {/* Actions */}
                  <div className="flex gap-3 mt-auto pt-5 border-t border-gray-100">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        e.location
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-[#16A34A] text-white text-sm font-semibold py-2.5 rounded-full hover:opacity-90 transition"
                    >
                      <i className="fa-solid fa-map-location-dot mr-2"></i>
                      Get directions
                    </a>
                    <a
                      href={tel}
                      className="flex-1 text-center bg-[#16A34A]/10 text-[#16A34A] text-sm font-semibold py-2.5 rounded-full hover:bg-[#16A34A]/20 transition"
                    >
                      <i className="fa-solid fa-phone mr-2"></i>
                      Call
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Shows only when no branch matches (the grid above is empty) */}
        <div className="hidden peer-empty:block text-center bg-white rounded-2xl border border-gray-100 shadow-sm py-16 px-6">
          <i className="fa-solid fa-store-slash text-gray-300 text-4xl mb-4"></i>
          <h3 className="text-base font-bold text-gray-800 mb-2">
            No branches found
          </h3>
          <p className="text-gray-500 text-sm mb-5">
            Try a different branch or clear your search.
          </p>
          <button
            onClick={() => {
              setGovernorate("All");
              setQuery("");
            }}
            className="bg-[#16A34A] text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:opacity-90 transition"
          >
            Show all branches
          </button>
        </div>
      </div>
    </section>
  );
}