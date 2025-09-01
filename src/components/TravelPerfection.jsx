import React from 'react';

const steps = [
  {
    title: 'Tell us what you want to do',
    description: 'Fill out a 2-minute questionnaire about how you like to travel',
    icon: (
      <svg width="64" height="64" fill="none" viewBox="0 0 64 64" className="mx-auto mb-4">
        <circle cx="32" cy="32" r="32" fill="#FEF3C7" />
        <path
          d="M20 44l8-20 8 20"
          stroke="#F97316"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="24" r="3" fill="#F97316" />
      </svg>
    ),
  },
  {
    title: 'Share Your Travel Preference & Dates',
    description: 'It all happens online. We recommend everything to your vision',
    icon: (
      <svg width="64" height="64" fill="none" viewBox="0 0 64 64" className="mx-auto mb-4">
        <circle cx="32" cy="32" r="32" fill="#FEF3C7" />
        <rect x="20" y="28" width="24" height="16" rx="3" fill="#F97316" />
        <rect x="26" y="34" width="12" height="4" rx="2" fill="#fff" />
      </svg>
    ),
  },
  {
    title: "We'll give you tailored recommendations",
    description: "Once you're happy with your final plan, We handle everything for you",
    icon: (
      <svg width="64" height="64" fill="none" viewBox="0 0 64 64" className="mx-auto mb-4">
        <circle cx="32" cy="32" r="32" fill="#FEF3C7" />
        <path
          d="M24 40l8-8 8 8"
          stroke="#F97316"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="28" y="24" width="8" height="8" rx="2" fill="#F97316" />
      </svg>
    ),
  },
];

const TravelPerfection = () => {
  return (
    <section className="bg-white pb-2 pt-16">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <h2 className="mb-8 text-xl font-bold tracking-tight text-orange-500  md:text-4xl">
          FIND TRAVEL PERFECTION, GUIDED BY EXPERTISE
        </h2>
        <p className=" mx-auto mb-12 max-w-2xl">
          Setting the benchmark in luxury travel planning through meticulous research and curated
          extras, ensuring seamless journeys to every corner of the globe without unnecessary
          detours.
        </p>
        <div className="flex flex-col items-stretch justify-center gap-10 md:flex-row md:gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="flex flex-1 flex-col items-center rounded-xl bg-white p-6 shadow-sm transition-shadow duration-200 hover:cursor-pointer hover:shadow-md border border-orange-100 hover:border-orange-200"
            >
              {step.icon}
              <h3 className="mb-2 text-center text-lg font-semibold text-gray-800">{step.title}</h3>
              <p className="text-center text-sm text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TravelPerfection;
