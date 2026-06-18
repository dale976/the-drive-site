import  { useState } from 'react';
import { Shield, Compass, Users, Menu, X } from 'lucide-react';
import lordBusinessImage from '../assets/Lord_Business.jpg';
import aboutCarImage from '../assets/about_car.jpg';

export default function AboutPage() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const pillars = [
        {
            icon: <Compass className="w-7 h-7 text-brandTeal" strokeWidth={1.5} />,
            title: "CURATED EXPLORATION",
            desc: "We don't do standard routes. Every tarmac deviation, mountain pass, and coastal corner is meticulously scouted to match the dynamics of elite machinery."
        },
        {
            icon: <Shield className="w-7 h-7 text-brandTeal" strokeWidth={1.5} />,
            title: "UNCOMPROMISING SAFETY",
            desc: "High performance requires absolute peace of mind. Our tours include dedicated mechanical support, trailing vehicle assistance, and advanced communication grids."
        },
        {
            icon: <Users className="w-7 h-7 text-brandTeal" strokeWidth={1.5} />,
            title: "ELITE COMMUNITY",
            desc: "Beyond the cars, we curate a collective of like-minded individuals. Stripping away pretension, we unite on a shared obsession for mechanical purity and adventure."
        }
    ];

    return (
        <div className="bg-brandDark text-white min-h-screen font-sans antialiased selection:bg-brandTeal selection:text-brandDark flex flex-col">

            {/* GLOBAL HEADER & NAVIGATION */}
            <nav className="border-b border-gray-900/80 backdrop-blur-md bg-brandDark/90 sticky top-0 z-50 h-24 flex-shrink-0">
                <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">

                    {/* Logo */}
                    <div className="flex flex-col cursor-pointer group">
                        <span className="text-[10px] tracking-[0.5em] text-gray-400 font-bold transition group-hover:text-brandTeal">THE</span>
                        <span style={{ fontFamily: 'RoadRage, sans-serif' }} className="text-3xl font-black italic tracking-wider text-brandTeal -mt-1.5 transform transition group-hover:scale-102">DRIVE</span>
                        <span className="text-[8px] tracking-[0.18em] text-gray-400 font-bold -mt-1">TOURING COMPANY</span>
                    </div>

                    {/* Navigation Links */}
                    <div className="hidden md:flex space-x-10 text-xs font-semibold tracking-[0.2em] text-gray-400">
                        <a href="/" className="hover:text-white transition-colors">HOME</a>
                        <a href="#story" className="hover:text-white hover:underline decoration-brandTeal decoration-2 underline-offset-8 transition-colors">OUR STORY</a>
                        <a href="#pillars" className="hover:text-white hover:underline decoration-brandTeal decoration-2 underline-offset-8 transition-colors">PILLARS</a>
                        <a href="#team" className="hover:text-white hover:underline decoration-brandTeal decoration-2 underline-offset-8 transition-colors">THE TEAM</a>
                    </div>

                    {/* CTA */}
                    <div className="hidden md:block">
                        <button className="bg-brandTeal text-brandDark font-bold px-7 py-3 tracking-[0.15em] text-xs hover:bg-white transition-all duration-300 uppercase">
                            Join The Collective
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden text-gray-400 hover:text-brandTeal transition" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Nav Dropdown */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-gray-900 bg-brandDark px-6 py-6 space-y-4">
                        <a href="/" className="block text-sm font-semibold tracking-widest text-gray-300 py-2">HOME</a>
                        <a href="#story" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold tracking-widest text-gray-300 py-2">OUR STORY</a>
                        <a href="#pillars" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold tracking-widest text-gray-300 py-2">PILLARS</a>
                        <button className="w-full bg-brandTeal text-brandDark font-bold py-3 tracking-widest text-xs mt-2">
                            JOIN THE COLLECTIVE
                        </button>
                    </div>
                )}
            </nav>

            {/* MINI-HERO HEADER */}
            <header className="relative h-[45vh] flex items-center justify-center overflow-hidden flex-shrink-0 border-b border-gray-900">
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{
                        backgroundImage: `
              linear-gradient(to bottom, rgba(11, 15, 18, 0.4), rgba(11, 15, 18, 1)), 
              url('${aboutCarImage}')
            `
                    }}
                />
                <div className="relative z-10 text-center px-6">
                    <span className="text-brandTeal text-xs font-extrabold tracking-[0.4em] uppercase block mb-3">Behind The Brand</span>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">
                        WHO WE <span className="italic font-black text-transparent bg-clip-text bg-gradient-to-r from-brandTeal to-cyan-400">ARE</span>
                    </h1>
                    <div className="w-12 h-[2px] bg-brandTeal mx-auto mt-4" />
                </div>
            </header>

            {/* SECTION 1: THE MANIFESTO */}
            <section id="story" className="py-24 max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                <div className="md:col-span-5 space-y-4">
                    <span className="text-brandTeal text-xs font-bold tracking-widest uppercase block">Our Manifesto</span>
                    <h2 className="text-3xl font-black tracking-tight uppercase leading-none">Chasing The Perfect Drive.</h2>
                </div>
                <div className="md:col-span-7 space-y-6 text-gray-400 text-sm leading-relaxed font-medium">
                    <p>
                        Founded by a collective of pure automotive purists, <strong className="text-white">THE DRIVE TOURING COMPANY</strong> was born out of a simple frustration: production tours felt too commercialized, and solo road-tripping left out the pristine logistics required to unleash proper supercars.
                    </p>
                    <p>
                        We don't build standard holiday packages. We build visceral, loud, tire-warming driving checkpoints across the country's most isolated, technical blacktop paths. It is an exploration of engineering marvels matched against geography.
                    </p>
                </div>
            </section>

            {/* SECTION 2: THE THREE PILLARS */}
            <section id="pillars" className="bg-brandGray/20 border-y border-gray-900 py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
                        <span className="text-brandTeal text-xs font-bold tracking-widest uppercase block">The Pillars</span>
                        <h2 className="text-2xl md:text-3xl font-black tracking-tight uppercase">HOW WE CORE OPERATE</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {pillars.map((pillar, idx) => (
                            <div key={idx} className="p-8 border border-gray-900 bg-brandDark relative group hover:border-brandTeal/30 transition-all duration-300">
                                <div className="mb-6 inline-block p-3 bg-brandGray/40 border border-gray-800 group-hover:border-brandTeal/50 transition-colors">
                                    {pillar.icon}
                                </div>
                                <h3 className="text-xs font-black tracking-[0.2em] mb-3 text-white">{pillar.title}</h3>
                                <p className="text-xs text-gray-400 leading-relaxed font-medium">{pillar.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 3: CORE TEAM DESIGN */}
            <section id="team" className="py-24 max-w-7xl mx-auto px-6">
                <div className="mb-16 text-center">
                    <span className="text-brandTeal text-xs font-bold tracking-widest uppercase block mb-2">The Organizers</span>
                    <h2 className="text-3xl font-black tracking-tight uppercase">DRIVEN BY PROFESSIONALS</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 max-w-4xl mx-auto">
                    {/* Member 1 */}
                    <div className="border border-gray-900 bg-brandGray/10 group">
                        <div className="h-72 overflow-hidden relative">
                            <img src={lordBusinessImage} alt="Founder" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" />
                        </div>
                        <div className="p-6 space-y-1 border-t border-gray-900 text-center">
                            <span className="text-[10px] text-brandTeal font-bold uppercase tracking-widest">Lord Business</span>
                            <h3 className="text-base font-black tracking-wide text-white uppercase">Lewis Harvey</h3>
                        </div>
                    </div>

                    {/* Member 2 */}
                    <div className="border border-gray-900 bg-brandGray/10 group">
                        <div className="h-72 overflow-hidden relative">
                            <img src="https://upload.wikimedia.org/wikipedia/en/9/99/Dora_the_Explorer_%28character%29.webp?w=1200&h=900&fit=crop&crop=faces&fm=jpg?auto=format&fit=crop&q=80&w=600" alt="Lead Scout" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" />
                        </div>
                        <div className="p-6 space-y-1 border-t border-gray-900 text-center">
                            <span className="text-[10px] text-brandTeal font-bold uppercase tracking-widest">Head of exploration</span>
                            <h3 className="text-base font-black tracking-wide text-white uppercase">Alan Dale</h3>
                        </div>
                    </div>
                </div>
            </section>

            {/* BRAND FOOTER UTILITY */}
            <footer className="bg-brandGray/20 border-t border-gray-900 py-16 text-center space-y-6 mt-auto z-10">
                <div className="flex justify-center space-x-6 text-gray-500">
                    <a href="#" className="hover:text-brandTeal transition" aria-label="Instagram">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                        </svg>
                    </a>
                    <a href="#" className="hover:text-brandTeal transition" aria-label="Facebook">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                        </svg>
                    </a>
                </div>

                <div className="text-[11px] text-gray-500 tracking-[0.3em] uppercase space-y-2">
                    <p>EXCLUSIVE SUPERCAR TOURS | EVENTS | EXPERIENCES</p>
                    <p className="text-gray-600">© {new Date().getFullYear()} THE DRIVE TOURING COMPANY. ALL RIGHTS RESERVED.</p>
                </div>

                <div className="pt-4">
                    <a href="https://thedrivetouringcompany.com" target="_blank" rel="noreferrer" className="text-brandTeal text-xs font-black tracking-[0.4em] hover:text-white transition duration-300 uppercase block">
                        THEDRIVETOURINGCOMPANY.COM
                    </a>
                </div>
            </footer>

        </div>
    );
}
