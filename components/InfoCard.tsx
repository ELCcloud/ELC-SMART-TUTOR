
import React from 'react';

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ icon, title, description, href }) => {
  return (
    <a
      href={href}
      className="group block bg-white rounded-xl shadow-md p-6 text-center transform transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
    >
      <div className="flex justify-center items-center mx-auto h-16 w-16 rounded-full bg-blue-100 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
        {icon}
      </div>
      <h3 className="mt-5 text-xl font-bold text-gray-800">
        {title}
      </h3>
      <p className="mt-2 text-sm text-gray-600">
        {description}
      </p>
    </a>
  );
};

export default InfoCard;
