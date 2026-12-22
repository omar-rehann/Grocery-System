"use client"
import { useState } from "react";

export default function TermsAndConditions() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // One accordion item (the content of each term is written manually below)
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
            Legal
          </span>
          <h2 className="text-3xl font-bold text-gray-800 mt-4 mb-3">
            Terms & Conditions
          </h2>
          <p className="text-gray-500 text-sm leading-7">
            Please read these terms carefully before using our website and
            services.
          </p>
          <p className="text-gray-400 text-xs mt-2">
            Last updated: December 1, 2026
          </p>
        </div>

        {/* Terms (written manually) */}
        <div className="space-y-4">
          <Item index={0} title="Acceptance of Terms">
            <p>
              By accessing or using our website and placing an order, you agree
              to be bound by these Terms and Conditions.
            </p>
            <p>
              If you do not agree with any part of them, please do not use our
              services.
            </p>
          </Item>

          <Item index={1} title="Products & Pricing">
            <p>
              We do our best to display product details, images and prices
              accurately.
            </p>
            <p>
              Prices may change without prior notice. The price confirmed at
              checkout is the one that applies to your order.
            </p>
          </Item>

          <Item index={2} title="Orders & Payment">
            <p>
              An order is confirmed only after payment is received or the
              cash-on-delivery option is accepted.
            </p>
            <p>
              We reserve the right to cancel any order due to stock shortage,
              pricing errors or suspected fraud.
            </p>
          </Item>

          <Item index={3} title="Delivery">
            <p>
              Delivery times are estimates and may vary depending on your
              location and demand.
            </p>
            <p>
              Please make sure your address and phone number are correct so the
              courier can reach you.
            </p>
          </Item>

          <Item index={4} title="Returns & Refunds">
            <p>
              If you receive a damaged or incorrect item, contact us within 24
              hours of delivery.
            </p>
            <p>
              Approved refunds are issued through the original payment method
              within 5–7 business days.
            </p>
          </Item>

          <Item index={5} title="User Responsibilities">
            <p>
              You agree to provide accurate information and to keep your
              account details secure.
            </p>
            <p>
              You also agree not to misuse the website in any way that could
              harm us or other users.
            </p>
          </Item>

          <Item index={6} title="Privacy & Data">
            <p>
              We collect only the information needed to process your orders and
              improve your experience. Your data is never sold to third
              parties.
            </p>
          </Item>

          <Item index={7} title="Changes to These Terms">
            <p>
              We may update these Terms from time to time. Continued use of the
              website after changes are posted means you accept the updated
              Terms.
            </p>
          </Item>
        </div>

        {/* Contact note */}
        <p className="text-center text-gray-500 text-sm mt-10">
          Questions about these terms?{" "}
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