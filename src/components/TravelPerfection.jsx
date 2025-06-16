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
    <section className="pt-16 pb-2 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-xl text-orange-500 md:text-4xl font-bold tracking-tight  mb-8">
          FIND TRAVEL PERFECTION, GUIDED BY EXPERTISE
        </h2>
        <p className=" max-w-2xl mx-auto mb-12">
          Setting the benchmark in luxury travel planning through meticulous research and curated
          extras, ensuring seamless journeys to every corner of the globe without unnecessary
          detours.
        </p>
        <div className="flex flex-col md:flex-row gap-10 md:gap-6 justify-center items-stretch">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="flex-1 bg-white rounded-xl shadow-sm p-6 flex flex-col items-center hover:shadow-md transition-shadow duration-200 hover:cursor-pointer"
            >
              {step.icon}
              <h3 className="font-semibold text-lg  mb-2 text-center">{step.title}</h3>
              <p className=" text-sm text-center">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TravelPerfection;
