import React from "react";
import { MousePointer, Image, Database } from "lucide-react";
import { Zap, Brain, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const ImageEditor = () => {
  const steps = [
    {
      id: 1,
      title: "Input Description",
      description: "Enter witness descriptions or known characteristics",
    },
    {
      id: 2,
      title: "Create Composite",
      description: "Use drag-and-drop tools to build facial features",
    },
    {
      id: 3,
      title: "AI Enhancement",
      description: "AI generates realistic facial representation",
    },
    {
      id: 4,
      title: "Database Match",
      description: "Search and match against criminal databases",
    },
  ];

  const features = [
    {
      icon: <Zap className="w-16 h-16 text-teal-400" />,
      title: "Lightning Fast",
      description: "Generate and match facial composites in under 30 seconds",
    },
    {
      icon: <Brain className="w-16 h-16 text-teal-400" />,
      title: "AI-Powered",
      description: "Advanced machine learning for realistic image generation",
    },
    {
      icon: <Shield className="w-16 h-16 text-teal-400" />,
      title: "Secure & Private",
      description: "End-to-end encryption and secure data handling",
    },
  ];

  return (
    <section className="bg-[#0b1e2a] py-20 px-6 text-white" id="solution">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
            Our AI-Powered Solution
          </h2>
          <p className="text-zinc-400/80 font-medium text-lg sm:text-xl max-w-3xl mx-auto mt-4">
            CrimeFace revolutionizes criminal identification with cutting-edge AI technology,
            providing fast, accurate, and reliable facial recognition capabilities.
          </p>
        </div>

        {/* Drag-and-Drop Card */}
        <div className="flex items-center justify-center" data-aos="zoom-in-up">
          <div className="bg-gray-800 border border-teal-800 hover:border-teal-400 transition-all duration-500 rounded-2xl p-11 text-center shadow-lg">
            <div className="flex justify-center">
              <div className="mb-6 bg-teal-800/80 p-3 w-18 h-18 flex items-center justify-center rounded-full">
                <MousePointer className="w-10 h-10 text-teal-400 mx-auto" />
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-3">
              Drag-and-Drop Features
            </h3>

            <p className="text-zinc-400 leading-relaxed text-sm sm:text-base mb-8">
              Intuitive facial feature creation with drag-and-drop functionality for easy realistic generation.
            </p>

            {/* UPDATED BUTTON (NEW TAB OPEN) */}
            <Link
              to="/auth/login"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-4 rounded-2xl bg-teal-800 shadow mt-4 hover:scale-110 transition-all duration-300 inline-block"
            >
              Explore Solution
            </Link>
          </div>
        </div>

        {/* How It Works Section */}
        <div className="mt-12" data-aos="fade-up">
          <div className="bg-gray-800 rounded-2xl p-12 px-4 sm:px-6 lg:px-12">
            <div className="text-3xl sm:text-3xl md:text-4xl font-bold text-center">
              How CrimeFace Works
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-7 justify-items-center text-center px-4 sm:px-6 lg:px-12">
              {steps.map((items, index) => (
                <div
                  key={index}
                  className="flex flex-col p-2 items-center text-center"
                  data-aos="zoom-in"
                  data-aos-delay={index * 150}
                >
                  <div className="bg-teal-500 mt-12 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold">
                    {items.id}
                  </div>
                  <h3 className="text-2xl font-bold mt-4">{items.title}</h3>
                  <p className="text-sm mt-4 text-zinc-300 font-bold">
                    {items.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Feature Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-center mt-16">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              {item.icon}
              <h3 className="text-2xl font-bold mt-4">{item.title}</h3>
              <p className="text-zinc-300 mt-3 text-md font-medium max-w-xs">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ImageEditor;