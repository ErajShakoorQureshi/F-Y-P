import React, { useEffect } from "react";
import { Clock, Search, Database, AlertTriangle } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const Terminal = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const issues = [
    {
      icon: <Clock className="text-red-400 w-8 h-8" />,
      title: "Time-Consuming Processes",
      description:
        "Traditional identification methods take hours or days, delaying critical investigations and allowing suspects to escape.",
    },
    {
      icon: <Search className="text-red-400 w-8 h-8" />,
      title: "Limited Accuracy",
      description:
        "Manual sketch artists and witness descriptions often lack precision, leading to misidentification and failed investigations.",
    },
    {
      icon: <Database className="text-red-400 w-8 h-8" />,
      title: "Fragmented Databases",
      description:
        "Criminal databases are often isolated and incompatible, making cross-referencing and comprehensive searches nearly impossible.",
    },
    {
      icon: <AlertTriangle className="text-red-400 w-10 h-10" />,
      title: "Resource Intensive",
      description:
        "Current methods require extensive human resources and specialized training, limiting scalability and increasing costs.",
    },
  ];

  return (
    <section
      className="py-22 px-4 sm:px-6 lg:px-12 text-white bg-gray-900"
      id="problem"
    >
      <div data-aos="fade-up">
        <div className="px-4 sm:px-6 lg:px-8 text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-center text-white ">
          The Challenge We Address
        </div>

        <p
          className="text-2xl text-zinc-200/80 text-center mt-7 max-w-4xl mx-auto md:!max-2xl leading-[1.5]"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          Law enforcement agencies worldwide face significant challenges in
          criminal identification, leading to delayed justice and compromised
          public safety.
        </p>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        {issues.map((feature, index) => (
          <div
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 200}
            className="bg-zinc-600/30 rounded-2xl border-[0.5px] border-transparent hover:!border-red-400 transition duration-300 p-10 flex items-start gap-4 mt-10"
          >
            <div className="flex items-center justify-center bg-red-400/20 rounded p-3 w-13 h-13">
              {feature.icon}
            </div>
            <div>
              <h2 className="text-lg font-bold sm:text-lg mb-5 md:text-2xl lg:text-3xl">
                {feature.title}
              </h2>
              <p className="text-gray-300 text-[16px]">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div
        className="bg-red-500/14 p-6 rounded-lg border px-4 sm:px-6 lg:px-12 border-red-400/30 mt-20"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div className="flex justify-center">
          <AlertTriangle className="text-red-400 w-18 h-18" />
        </div>

        <h2 className="text-white mt-4 font-bold text-center text-4xl sm:text-2xl md:text-4xl">
          The Cost of Inefficiency
        </h2>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 items-center text-center"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <div data-aos="zoom-in" data-aos-delay="450">
            <h2 className="text-4xl text-red-400 mt-5 font-bold">72%</h2>
            <p className="text-gray-300 text-lg font-bold mt-2">
              of cases delayed due to identification issues
            </p>
          </div>

          <div data-aos="zoom-in" data-aos-delay="550">
            <h2 className="text-4xl text-red-400 mt-5 font-bold">48hrs</h2>
            <p className="text-gray-300 text-lg font-bold mt-2">
              average time for traditional identification
            </p>
          </div>

          <div data-aos="zoom-in" data-aos-delay="650">
            <h2 className="text-4xl text-red-400 mt-5 font-bold">$2.3M</h2>
            <p className="text-gray-300 text-md font-bold mt-2">
              annual cost per agency for manual processes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Terminal;
