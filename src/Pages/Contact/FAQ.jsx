
import React, { useState } from "react";

const faqData = [
  {
    question: "Who can join ACMW?",
    answer:
      "ACMW is open to all female students of Manipal Institute of Technology, irrespective of branch.",
  },
  {
    question: "Is prior coding experience required?",
    answer:
      "No, beginners are welcome. ACMW conducts sessions for all skill levels.",
  },
  {
    question: "What kind of events does ACMW organize?",
    answer:
      "Workshops, hackathons, talks, and hands-on technical sessions.",
  },
  {
    question: "How can I become a member?",
    answer:
      "You can register during our membership drives or contact us.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex((current) =>
      current === index ? null : index
    );
  };

  return (
    <section className="relative z-10 w-full max-w-5xl mx-auto px-[clamp(16px,4vw,40px)] pt-8 pb-16 md:pt-10 md:pb-24">

      {/* TITLE SECTION */}

      <div className="mb-12">
        <h2 className="text-[clamp(1.8rem,8vw,35px)] min-[721px]:text-[35px] font-black text-white mb-0">
  FAQs
</h2>

        <div className="w-[130px] h-[6px] bg-[#2B609E] rounded-full mb-3"></div>

        <p className="text-gray-400 italic">
          Frequently Asked Questions
        </p>
      </div>

      {/* ACCORDION LIST */}

      <div className="space-y-4">
        {faqData.map((item, index) => (
          <div
            key={index}
            className="bg-[#2D2A3D]/50 border border-white/5 rounded-2xl overflow-hidden transition-all duration-300"
          >
            <button
              type="button"
              onClick={() => toggleFAQ(index)}
              aria-expanded={openIndex === index}
              className="w-full px-4 sm:px-6 md:px-8 py-5 md:py-6 flex items-center justify-between gap-4 text-left hover:bg-white/5 transition-colors"
            >
              <span className="text-base sm:text-lg md:text-xl font-semibold text-white">
                {item.question}
              </span>

              <span className="text-3xl text-white font-light">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            <div
              className={`px-4 sm:px-6 md:px-8 transition-all duration-300 ease-in-out overflow-hidden ${
                openIndex === index
                  ? "max-h-40 pb-6 opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-gray-400 leading-relaxed">
                {item.answer}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
