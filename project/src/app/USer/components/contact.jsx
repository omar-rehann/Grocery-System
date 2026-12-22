"use client";
import { useState } from "react";

const contactInfo = [
  {
    icon: "fa-solid fa-phone",
    label: "Phone",
    value: "+1 (800) 123-4567",
    sub: "Available 24/7 for emergencies",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: "fa-solid fa-envelope",
    label: "Email",
    value: "support@medbook.com",
    sub: "We reply within 24 hours",
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
  {
    icon: "fa-solid fa-location-dot",
    label: "Address",
    value: "123 Health Ave, New York, NY",
    sub: "Main clinic headquarters",
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
  {
    icon: "fa-solid fa-clock",
    label: "Working Hours",
    value: "Mon – Fri: 8am – 8pm",
    sub: "Sat – Sun: 9am – 5pm",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];



export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="p-4 bg-slate-100  px-4">

      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
          Contact Us
        </span>
        <h1 className="text-4xl font-bold text-slate-900 mb-3">
          We're here to help you
        </h1>
        <p className="text-slate-500 text-lg max-w-xl mx-auto">
          Reach out to our medical team for appointments, inquiries, or support. We respond quickly.
        </p>
      </div>

      {/* Info Cards */}
      <div className=" mx-auto grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-4 mb-10">
        {contactInfo.map((item, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-3">
            <div className={`w-11 h-11 rounded-xl ${item.bg} flex items-center justify-center`}>
              <i className={`${item.icon} ${item.color} text-lg`}></i>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">{item.label}</p>
              <p className="text-sm font-semibold text-slate-800">{item.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Form */}
      <div className=" mx-auto bg-white rounded-2xl shadow-sm p-8">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
            <i className="fa-solid fa-circle-check text-green-500 text-6xl"></i>
            <h2 className="text-xl font-semibold text-slate-800">Message Sent!</h2>
            <p className="text-slate-400 text-sm max-w-xs">
              Thank you for reaching out. Our team will get back to you within 24 hours.
            </p>
            <button
              onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", message: "" }); }}
              className="mt-2 text-blue-600 text-sm underline underline-offset-2"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <h2 className="text-xl font-semibold text-slate-800">Send us a message</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Full Name</label>
                <input
                  name="name" value={form.name} onChange={handleChange} required
                  placeholder="John Doe"
                  className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Email Address</label>
                <input
                  name="email" type="email" value={form.email} onChange={handleChange} required
                  placeholder="john@email.com"
                  className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1  gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Phone (optional)</label>
                <input
                  name="phone" value={form.phone} onChange={handleChange}
                  placeholder="+1 (000) 000-0000"
                  className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition"
                />
              </div>
              
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Message</label>
              <textarea
                name="message" value={form.message} onChange={handleChange} required
                rows={5} placeholder="Describe your inquiry or question..."
                className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition resize-none"
              />
            </div>

               <button
            type="submit"
            className="w-full rounded bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Send Message
            <i className="fas fa-paper-plane ml-2"></i>
          </button>
          </form>
        )}
      </div>
    </div>
  );
}
