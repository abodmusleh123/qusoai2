import React from "react";

type StepProps = {
  number: number;
  title: string;
  description: string;
};

const Step = ({ number, title, description }: StepProps) => {
  return (
    <div className="flex flex-col items-center text-center">
      {/* الدائرة بالرقم */}
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-600 text-white text-lg font-bold mb-4">
        {number}
      </div>

      {/* العنوان */}
      <h3 className="font-semibold text-lg mb-2">{title}</h3>

      {/* الوصف */}
      <p className="text-gray-600 text-sm max-w-xs">{description}</p>
    </div>
  );
};