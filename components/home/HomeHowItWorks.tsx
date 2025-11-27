import React from "react";
import { HowItWorksStep } from "./types";
import { ArrowRight } from "lucide-react";

interface HomeHowItWorksProps {
  steps: HowItWorksStep[];
}

export const HomeHowItWorks: React.FC<HomeHowItWorksProps> = ({ steps }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 border border-gray-100">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-gray-900">
          How It Works
        </h2>
        <p className="text-lg text-gray-600">
          Get started in three simple steps
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 relative">
        {/* Connecting line for desktop */}
        <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary-200 via-primary-300 to-primary-200"></div>

        {steps.map((step, index) => (
          <div key={step.number} className="text-center relative group">
            {/* Arrow between steps on mobile */}
            {index < steps.length - 1 && (
              <div className="md:hidden flex justify-center my-6">
                <ArrowRight className="w-6 h-6 text-primary-400 rotate-90" />
              </div>
            )}

            <div className="relative z-10">
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-full w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl sm:text-4xl font-bold text-white">
                  {step.number}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 text-gray-900 group-hover:text-primary-600 transition-colors">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
