import React from "react";

type CartProps = {
  icon: string;
  title: string;
  description: string;
};

export default function Cart({ icon, title, description }: CartProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6 text-center cursor-pointer">
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}
