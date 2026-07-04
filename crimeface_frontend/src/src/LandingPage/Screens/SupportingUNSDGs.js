import React, { useEffect } from 'react';
import { Scale, Users, Globe, Shield } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function SupportingUNSDGs() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  const sdgCards = [
    {
      number: '16',
      icon: Scale,
      title: 'Peace, Justice and Strong Institutions',
      description:
        'Promoting peaceful and inclusive societies, providing access to justice for all, and building effective, accountable institutions.',
      impact:
        'Enhancing law enforcement capabilities to ensure swift and accurate criminal identification.',
    },
    {
      number: '11',
      icon: Users,
      title: 'Sustainable Cities and Communities',
      description:
        'Making cities and human settlements inclusive, safe, resilient and sustainable through advanced technology.',
      impact:
        'Creating safer urban environments through improved criminal identification and prevention.',
    },
    {
      number: '17',
      icon: Globe,
      title: 'Partnerships for the Goals ',
      description:
        'Strengthening global partnerships and cooperation worldwide among nations and communities to achieve sustainable development goals.',
      impact:
        'Facilitating international cooperation in law enforcement through shared AI technology.',
    },
  ];

  const stats = [
    { value: '50+', label: 'Countries Supported' },
    { value: '1000+', label: 'Law Enforcement Agencies' },
    { value: '95%', label: 'Crime Resolution Improvement' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8" id="sdg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16" data-aos="fade-down">
          <h1 className="text-4xl font-bold mb-4">Supporting UN SDGs</h1>
          <p className="text-gray-400 max-w-3xl mx-auto">
            CrimeFace aligns with the United Nations Sustainable Development Goals,
            contributing to a safer, more just, and sustainable world through innovative AI
            technology.
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {sdgCards.map((card, index) => (
            <div
              key={index}
              className="bg-gray-800 border border-gray-700 rounded-lg p-6 flex flex-col justify-between card-hover group transition-all duration-300 hover:border-teal-500 h-full"
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              <div className="flex flex-col items-center text-center mb-4">
                <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center text-2xl font-bold mb-4 icon-bg-hover group-hover:bg-teal-300 transition-all duration-300">
                  {card.number}
                </div>
                <div className="flex items-center justify-center mb-4 bg-teal-400/20 p-2 rounded-full">
                  <card.icon className="w-8 h-8 text-teal-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">{card.title}</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {card.description}
              </p>
              <div className="mt-4 bg-teal-400/20 p-8 rounded-2xl">
                <p className="text-teal-500 text-lg font-semibold mb-2">Our Impact:</p>
                <p className="text-gray-300 text-md">{card.impact}</p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="bg-gray-800 border border-gray-700 rounded-lg p-8 text-center"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div className="flex justify-center mb-4">
            <Shield className="w-12 h-12 text-teal-500" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Our Commitment to Global Safety</h2>
          <p className="text-gray-400 max-w-3xl mx-auto mb-8">
            By leveraging AI for criminal identification, we're not just building technology – we're contributing to a
            global movement toward safer communities, stronger institutions, and more effective international
            cooperation in law enforcement.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {stats.map((stat, index) => (
              <div key={index} data-aos="zoom-in" data-aos-delay={index * 150}>
                <p className="text-4xl font-bold text-teal-500 mb-2">{stat.value}</p>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
