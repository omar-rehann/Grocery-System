"use client"
import { useState } from "react";

const faqs = [
  {
    question: "How do I place an order?",
    answer:
      "Browse our products, add what you need to your cart, and proceed to checkout. You'll get a confirmation as soon as your order is placed.",
  },
  {
    question: "How fresh are your fruits and vegetables?",
    answer:
      "We source our produce daily from trusted farms and check quality before every delivery, so you always get fresh products.",
  },
  {
    question: "What are the delivery times?",
    answer:
      "We deliver every day. Most orders arrive within 24 hours, and you can choose a delivery slot at checkout.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "You can pay by cash on delivery, credit or debit card, or mobile wallet.",
  },
  {
    question: "Can I return or exchange a product?",
    answer:
      "Yes. If an item is damaged or not fresh, contact us within 24 hours of delivery and we'll replace it or refund you.",
  },
  {
    question: "Do you offer discounts for bulk orders?",
    answer:
      "Yes, we offer special prices for large orders. Contact our support team and we'll prepare a custom offer for you.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className=" mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="bg-[#16A34A]/10 text-[#16A34A] text-xs font-semibold px-4 py-2 rounded-full">
            FAQ
          </span>
          <h2 className="text-3xl font-bold text-gray-800 mt-4 mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 text-sm leading-7">
            Everything you need to know about our products and delivery.
          </p>
        </div>

        {/* Questions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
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
                  <h3
                    className={`text-base font-bold transition ${
                      isOpen ? "text-[#16A34A]" : "text-gray-800"
                    }`}
                  >
                    {faq.question}
                  </h3>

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

                {/* Smooth open/close */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-gray-500 text-sm leading-7">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}