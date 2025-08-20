import React from "react";

const services = [
  {
    id: 1,
    title: "Web Development",
    description: "Build responsive and dynamic web applications using the latest front-end and back-end technologies.",
  },
  {
    id: 2,
    title: "Front-End Development",
    description: "Design and implement interactive, user-friendly interfaces with HTML, CSS, and JavaScript.",
  },
  {
    id: 3,
    title: "Back-End Development",
    description: "Create scalable server-side applications with Node.js, Express, and integrate databases like MySQL or MongoDB.",
  },
  {
    id: 4,
    title: "API Integration",
    description: "Seamlessly integrate third-party APIs to enhance the functionality of web applications.",
  },
  {
    id: 5,
    title: "E-commerce Development",
    description: "Build custom e-commerce platforms with features like product catalogs, payment integration, and user management.",
  },
  {
    id: 6,
    title: "Web Maintenance & Support",
    description: "Provide regular updates, bug fixes, and ongoing support to ensure your web application stays secure and up-to-date.",
  },
];
const Service = () => {
  return (
    <div className="bg-black text-white py-20" id="service">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12">My Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-gray-800 px-6 pb-6 rounded-lg hover:shadow-lg transform 
              transition-transform duration-300 hover:scale-105"
            >
              <div
                className="text-right text-2xl font-bold text-transparent bg-clip-text 
              bg-gradient-to-r from-green-600 to-blue-400"
              >
                {service.id}
              </div>
              <h3 className="mt-2 text-2xl font-bold text-transparent bg-clip-text 
              bg-gradient-to-r from-green-400 to-blue-500">
                {service.title}
              </h3>
              <p className="mt-2 text-gray-300">{service.description}</p>
              <a href="#" className="mt-4 inline-block text-green-400 hover:text-blue-500">Read More</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Service;
