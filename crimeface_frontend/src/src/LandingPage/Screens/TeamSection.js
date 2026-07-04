import React, { useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";
import { Linkedin, Github, Mail } from 'lucide-react';

// 1. **Image Files Import Karein**
// File path aapke file structure ke mutabik adjust karna padega.
// Agar 'e.png' aur 'j.png' 'TeamSection.js' ke barabar mein hain:
import erajImage from './e.png'; // Ya './e.jpg' agar woh jpg hai
import javeriaImage from './j.png'; // Ya './j.jpg' agar woh jpg hai
// Agar images 'src/Screens/e.png' mein hain aur aap 'src/Screens/TeamSection.js' mein hain, toh upar waala path sahi hoga.
// Agar images 'src/assets' ya 'src/images' mein hain, toh path adjust karein.

export default function TeamSection() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
        });
    }, []);

    const teamMembers = [
        {
            name: "Eraj Shakoor",
            role: "Lead Software Engineer",
            badge: "Expert",
            // 2. **Imported Variable Use Karein**
            image: erajImage, // String ki bajaye imported variable use karein
            description: "Full-stack developer specializing in scalable AI systems and cloud infrastructure. Expert in building robust criminal identification platforms with 8 years experience."
        },
        {
            name: "Javeria Inam",
            role: "AI Research Director",
            badge: "Expert",
            // 2. **Imported Variable Use Karein**
            image: javeriaImage, // String ki bajaye imported variable use karein
            description: "PhD in Computer Vision with 10+ years in facial recognition technology and machine learning research. Leading the development of advanced AI algorithms for criminal identification."
        }
    ];

    // 👇 Scroll & Highlight Logic
    const scrollToContact = () => {
        const section = document.getElementById("contact");
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });

            // Add highlight effect
            section.classList.add("highlight-contact");

            // Remove highlight after 2.5 seconds
            setTimeout(() => {
                section.classList.remove("highlight-contact");
            }, 2500);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4 sm:px-6 lg:px-8" id='team'>
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16" data-aos="fade-down">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Meet Our Expert Team
                    </h1>
                    <p className="text-slate-300 text-lg max-w-3xl mx-auto">
                        Our diverse team of experts combines cutting-edge AI research with practical law enforcement experience to deliver innovative criminal identification solutions.
                    </p>
                </div>

                {/* Team Members */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className="group bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-teal-500 transition-all duration-300"
                            data-aos="zoom-in-up"
                            data-aos-delay={index * 200}
                        >
                            {/* Profile Image */}
                            <div className="flex justify-center mb-6 relative" data-aos="fade-up">
                                <div className="relative">
                                    <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-slate-700 group-hover:ring-teal-500 transition-all duration-300">
                                        <img
                                            // 3. **Image Source Sahi Hai**
                                            src={member.image} 
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <span className="absolute top-0 right-0 bg-teal-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                                        {member.badge}
                                    </span>
                                </div>
                            </div>

                            {/* Name & Role */}
                            <h3 className="text-2xl font-bold text-white text-center mb-2" data-aos="fade-right">
                                {member.name}
                            </h3>
                            <p className="text-teal-400 text-center font-medium mb-4" data-aos="fade-left">
                                {member.role}
                            </p>

                            {/* Description */}
                            <p className="text-slate-300 text-center text-sm leading-relaxed mb-6" data-aos="fade-up">
                                {member.description}
                            </p>

                            {/* Social Links */}
                            <div className="flex justify-center gap-4" data-aos="fade-up" data-aos-delay="200">
                                <button className="p-2 rounded-lg hover:bg-gray-400/10 text-slate-400 hover:text-teal-400 transition-all duration-300">
                                    <Linkedin className="w-5 h-5" />
                                </button>
                                <button className="p-2 rounded-lg hover:bg-gray-400/10 text-slate-400 hover:text-teal-400 transition-all duration-300">
                                    <Github className="w-5 h-5" />
                                </button>
                                <button className="p-2 rounded-lg hover:bg-gray-400/10 text-slate-400 hover:text-teal-400 transition-all duration-300">
                                    <Mail className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Join Our Mission Section */}
                <div
                    className="bg-gradient-to-r from-slate-800/80 to-teal-900/30 backdrop-blur-sm rounded-2xl p-12 border border-teal-500/30"
                    data-aos="fade-up"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
                        Join Our Mission
                    </h2>
                    <p className="text-slate-300 text-center mb-8 max-w-2xl mx-auto">
                        We're always looking for talented individuals who share our passion for using AI technology to make the world safer. Join our team and help shape the future of criminal identification systems.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4" data-aos="zoom-in-up">
                        <button
                            onClick={scrollToContact}
                            className="px-8 py-3 bg-transparent border-2 shadow-lg hover:shadow-teal-500/50 border-teal-500 hover:bg-teal-500 text-teal-400 hover:text-slate-900 font-bold rounded-lg transition-all duration-300"
                        >
                            Contact HR
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}