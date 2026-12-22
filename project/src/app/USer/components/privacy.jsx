"use client"

import { useState } from "react";

export default function PrivacyPolicy() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // One accordion item (the content of each section is written manually below)
  const Item = ({ index, title, children }) => {
    const isOpen = openIndex === index;

    return (
      <div
        className={`bg-white rounded-2xl border overflow-hidden transition-all duration-300 ${
          isOpen
            ? "border-[#16A34A] shadow-lg"
            : "border-gray-100 shadow-sm hover:shadow-md"
        }`}
      >
        <button
          onClick={() => toggle(index)}
          className="w-full flex items-center justify-between gap-4 p-6 text-left"
          aria-expanded={isOpen}
        >
          <div className="flex items-center gap-4">
            <span
              className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition ${
                isOpen
                  ? "bg-[#16A34A]/10 text-[#16A34A]"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {index + 1}
            </span>
            <h3
              className={`text-base font-bold transition ${
                isOpen ? "text-[#16A34A]" : "text-gray-800"
              }`}
            >
              {title}
            </h3>
          </div>

          <span
            className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
              isOpen
                ? "bg-[#16A34A] text-white rotate-180"
                : "bg-gray-100 text-gray-500"
            }`}
          >
            <i className="fa-solid fa-chevron-down text-xs"></i>
          </span>
        </button>

        <div
          className={`grid transition-all duration-300 ease-in-out ${
            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-6 pb-6 text-gray-500 text-sm leading-7 space-y-3">
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className=" mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="bg-[#16A34A]/10 text-[#16A34A] text-xs font-semibold px-4 py-2 rounded-full">
            Privacy
          </span>
          <h2 className="text-3xl font-bold text-gray-800 mt-4 mb-3">
            Privacy Policy
          </h2>
          <p className="text-gray-500 text-sm leading-7">
            This page explains what personal information we collect, why we
            collect it, and how we protect it.
          </p>
          <p className="text-gray-400 text-xs mt-2">
            Last updated: December 1, 2026
          </p>
        </div>

        {/* Sections (written manually) */}
        <div className="space-y-4">
          <Item index={0} title="Information We Collect">
            <p>When you use our website or place an order, we may collect:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Your name, phone number and email address</li>
              <li>Your delivery address</li>
              <li>Your order history and preferences</li>
              <li>Basic device and browser information</li>
            </ul>
          </Item>

          <Item index={1} title="How We Use Your Information">
            <p>We use your information only to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Process and deliver your orders</li>
              <li>Contact you about your order or support requests</li>
              <li>Improve our products, website and service</li>
              <li>Send offers and updates, only if you agreed to receive them</li>
            </ul>
          </Item>

          <Item index={2} title="Sharing Your Information">
            <p>We never sell your personal data.</p>
            <p>
              We share it only with partners who help us run the service, such
              as delivery companies and payment providers, and only the
              information they need to do their job. We may also share data
              when required by law.
            </p>
          </Item>

          <Item index={3} title="Cookies">
            <p>
              We use cookies to keep you signed in, remember your cart and
              understand how the website is used.
            </p>
            <p>
              You can disable cookies in your browser settings, but some parts
              of the website may not work properly without them.
            </p>
          </Item>

          <Item index={4} title="Data Security">
            <p>
              We use reasonable technical and organizational measures to protect
              your information from unauthorized access, loss or misuse.
            </p>
            <p>
              No method of transmission over the internet is completely secure,
              so we cannot guarantee absolute security.
            </p>
          </Item>

          <Item index={5} title="Your Rights">
            <p>You can contact us at any time to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Ask for a copy of the data we hold about you</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your data</li>
              <li>Opt out of marketing messages</li>
            </ul>
          </Item>

          <Item index={6} title="Data Retention">
            <p>
              We keep your information only as long as needed to provide our
              services, meet legal obligations and resolve disputes. After
              that, it is deleted or anonymized.
            </p>
          </Item>

          <Item index={7} title="Children's Privacy">
            <p>
              Our services are not intended for children under 13, and we do
              not knowingly collect their personal information.
            </p>
          </Item>

          <Item index={8} title="Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. When we do,
              we will change the "Last updated" date at the top of this page.
            </p>
          </Item>
        </div>

        {/* Contact note */}
        <p className="text-center text-gray-500 text-sm mt-10">
          Questions about your privacy?{" "}
          <a
            href="/contact"
            className="text-[#16A34A] font-semibold hover:underline"
          >
            Contact us
          </a>
        </p>
      </div>
    </section>
  );
}