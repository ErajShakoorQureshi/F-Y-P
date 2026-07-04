import React from 'react';
import { Brain, Eye, Database, Shield, Cloud, Zap } from 'lucide-react';

export default function Technology() {
  const technologies = [
    {
      icon: Brain,
      title: "Machine Learning",
      description: "Advanced neural networks and deep learning algorithms for facial recognition and pattern analysis.",
      tools: "TensorFlow, PyTorch, OpenCV"
    },
    {
      icon: Eye,
      title: "Computer Vision",
      description: "Sophisticated image processing and facial feature detection using state-of-the-art computer vision.",
      tools: "OpenCV, YOLO, MediaPipe"
    },
    {
      icon: Database,
      title: "Big Data Processing",
      description: "Scalable database systems for storing and querying millions of facial records efficiently.",
      tools: "MongoDB, PostgreSQL, Redis"
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "End-to-end encryption and secure authentication to protect sensitive criminal data.",
      tools: "AES-256, OAuth 2.0, JWT"
    },
    {
      icon: Cloud,
      title: "Cloud Computing",
      description: "High-performance cloud infrastructure for real-time processing and global accessibility.",
      tools: "AWS, Kubernetes"
    },
    {
      icon: Zap,
      title: "Real-time Processing",
      description: "Optimized algorithms for instant facial matching and composite generation.",
      tools: "Node.js, WebSockets, Redis"
    }
  ];

  const specs = [
    { value: "70.17%", label: "Recognition Accuracy" },
    { value: "<30s", label: "Processing Time" },
    { value: "65+", label: "Database Records" },
    { value: "24/7", label: "System Availability" }
  ];

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4 sm:px-6 lg:px-8"
      id='technology'
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16" data-aos="fade-down">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cutting-Edge Technologies
          </h1>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto">
            CrimeFace leverages the latest advancements in AI, machine learning, and cloud computing to deliver unparalleled performance and accuracy.
          </p>
        </div>

        {/* Technology Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group bg-gray-900 backdrop-blur-sm rounded-xl p-12 border border-slate-700 hover:border-teal-500 transition-all duration-300 cursor-pointer"
              data-aos="zoom-in-up"
              data-aos-delay={index * 150}
            >
              <div className="flex justify-center mb-4" data-aos="fade-up">
                <div className="p-4 bg-teal-500/20 rounded-full group-hover:bg-teal-400/30 transition-colors duration-300">
                  <tech.icon className="w-13 h-13 text-teal-400" strokeWidth={1.5} />
                </div>
              </div>
              <h3
                className="text-xl font-bold text-white text-center mb-3"
                data-aos="fade-right"
              >
                {tech.title}
              </h3>
              <p
                className="text-slate-300 text-center text-md mb-4 leading-relaxed"
                data-aos="fade-up"
              >
                {tech.description}
              </p>
              <p
                className="text-teal-400 text-center text-sm font-medium"
                data-aos="fade-left"
              >
                {tech.tools}
              </p>
            </div>
          ))}
        </div>

        {/* Specifications Section */}
        <div
          className="bg-gradient-to-r from-slate-800/80 to-teal-900/30 backdrop-blur-sm rounded-2xl p-8 border border-teal-500/30"
          data-aos="fade-up"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-4">
            Technical Specifications
          </h2>
          <p className="text-slate-300 text-center mb-10 max-w-3xl mx-auto">
            Our platform is built on enterprise-grade infrastructure designed for reliability, scalability, and performance.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8" data-aos="zoom-in-up">
            {specs.map((spec, index) => (
              <div key={index} className="text-center" data-aos-delay={index * 200}>
                <div className="text-3xl md:text-4xl font-bold text-teal-400 mb-2">
                  {spec.value}
                </div>
                <div className="text-slate-300 text-sm">
                  {spec.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
