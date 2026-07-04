import React from "react";
import { Target, Users, Globe } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Target className="w-14 h-14 text-teal-400" />,
      title: "Precision",
      description:
        "70.17% accuracy in facial recognition and matching with advanced AI algorithms",
    },
    {
      icon: <Users className="w-14 h-14 text-teal-400" />,
      title: "Collaboration",
      description:
        "Multi-agency support with secure data sharing and collaborative investigation tools",
    },
    {
      icon: <Globe className="w-14 h-14 text-teal-400" />,
      title: "Global Impact",
      description:
        "Supporting law enforcement agencies worldwide in creating safer communities",
    },
  ];

  return (
    <section
      className="py-24 text-white bg-[#0a192f] flex justify-center items-center"
      id="about"
    >
      <div className="w-full max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-200 mb-4"
            data-aos="fade-down"
          >
            About CrimeFace
          </h2>
          <p
            className="text-zinc-200/80 leading-relaxed max-w-3xl mx-auto text-lg"
            data-aos="zoom-in"
          >
            CrimeFace is an innovative AI-powered platform designed to
            revolutionize criminal identification through advanced facial
            recognition technology and machine learning algorithms.
          </p>
        </div>


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          <div className="space-y-4" data-aos="fade-right">
            <h2 className="text-4xl font-bold text-teal-400">Our Mission</h2>
            <p className="text-zinc-200/100 font-semibold text-lg leading-relaxed">
              To enhance public safety and law enforcement capabilities by
              providing cutting-edge AI technology that can accurately identify
              suspects and criminals through facial recognition, helping create
              safer communities worldwide.
            </p>
            <p className="text-zinc-200/100 font-semibold text-lg leading-relaxed">
              We believe in leveraging technology responsibly to support justice
              while maintaining ethical standards and protecting individual
              privacy rights.
            </p>
          </div>

          <div className="flex justify-center" data-aos="fade-left">
            <div className="bg-gray-800 w-full max-w-lg rounded-2xl p-10 shadow-lg border border-gray-700">
              <h2 className="text-3xl text-teal-400 font-bold mb-6 text-center">
                Key Features
              </h2>
              <ul className="list-disc text-zinc-200/80 marker:text-teal-400 leading-relaxed space-y-3 px-6">
                <li className="text-lg font-semibold">
                  Drag-and-drop facial feature creation interface
                </li>
                <li className="text-lg font-semibold">
                  Realistic AI-generated images
                </li>
                <li className="text-lg font-semibold">
                  Advanced database face matching algorithms
                </li>
                <li className="text-lg font-semibold">
                  Real-time processing and analysis
                </li>
                <li className="text-lg font-semibold">
                  Secure and encrypted data handling
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-gray-800 p-10 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 text-center border border-gray-700"
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              <div className="flex justify-center mb-5">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-teal-400">
                {item.title}
              </h3>
              <p className="text-zinc-200/80 text-lg leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
