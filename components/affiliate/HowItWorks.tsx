// components/affiliate/HowItWorks.tsx
import React from "react";

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Sign Up",
      description: "Sign up to gain access to your affiliate dashboard",
    },
    {
      number: 2,
      title: "Share",
      description: "Share your custom affiliate link with your audience",
    },
    {
      number: 3,
      title: "Earn",
      description: "Earn 20% of revenue from your referrals for 12 months",
    },
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* العنوان الرئيسي */}
        <h2 className="text-3xl font-bold mb-2">How It Works</h2>
        <p className="text-gray-600 mb-12">
          Start earning in three simple steps
        </p>

        {/* الخطوات */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-16">
          {steps.map((step, i) => (
            <React.Fragment key={i}>
              <div className="flex flex-col items-center text-center">
                {/* الدائرة بالرقم */}
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-600 text-white text-lg font-bold mb-4">
                  {step.number}
                </div>

                {/* العنوان */}
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>

                {/* الوصف */}
                <p className="text-gray-600 text-sm max-w-xs">
                  {step.description}
                </p>
              </div>

              {/* السهم بين الخطوات (إلا آخر وحدة) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block text-gray-400">
                  ➝
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
