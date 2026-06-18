import { useState } from 'react';
import { Car, Map, Shield, Calendar, ChevronRight, Menu, X } from 'lucide-react';
import heroImage from '../assets/hero_image.jpg';
import roadRageFont from '../fonts/Road_Rage.otf';

export default function LandingPage() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Data mapping directly from your theme deck layout
    const upcomingEvents = [
        {
            id: 1,
            title: "The ALPINE GT 2027",
            date: "SAT 15 JUN",
            route: "Thrilling Alpine rush",
            image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200"
        },
        // {
        //     id: 2,
        //     title: "Napoleon GT 26",
        //     date: "SUN 30 JUN",
        //     route: "N85 Route Napoleon",
        //     image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1200"
        // }
    ];

    const features = [
        {
            icon: <Car className="w-7 h-7 text-brandTeal" strokeWidth={1.5} />,
            title: "EXCLUSIVE SUPERCARS",
            desc: "The world's most sought after cars."
        },
        {
            icon: <Map className="w-7 h-7 text-brandTeal" strokeWidth={1.5} />,
            title: "EPIC ROUTES",
            desc: "Hand-picked drives on Australia's best roads."
        },
        {
            icon: <Shield className="w-7 h-7 text-brandTeal" strokeWidth={1.5} />,
            title: "UNFORGETTABLE EXPERIENCES",
            desc: "Curated events. Lasting memories."
        },
        {
            icon: <Calendar className="w-7 h-7 text-brandTeal" strokeWidth={1.5} />,
            title: "MEMBERS & EVENTS",
            desc: "Join us for exclusive events & benefits."
        }
    ];

    return (
        <div className="bg-brandDark text-white min-h-screen font-sans antialiased selection:bg-brandTeal selection:text-brandDark flex flex-col">
            <style>{`
                @font-face {
                    font-family: 'RoadRage';
                    src: url('${roadRageFont}') format('opentype');
                    font-display: swap;
                }
            `}</style>

            {/* GLOBAL HEADER & NAVIGATION */}
            <nav className="border-b border-gray-900/80 backdrop-blur-md bg-brandDark/90 sticky top-0 z-50 h-24 flex-shrink-0">
                <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">

                    {/* Logo Mimicking Deck Typography */}
                    <div className="flex flex-col cursor-pointer group">
                        <span className="text-[10px] tracking-[0.5em] text-gray-400 font-bold transition group-hover:text-brandTeal">THE</span>
                        <span style={{ fontFamily: 'RoadRage, sans-serif' }} className="text-3xl font-black italic tracking-wider text-brandTeal -mt-1.5 transform transition group-hover:scale-102">DRIVE</span>
                        <span className="text-[8px] tracking-[0.18em] text-gray-400 font-bold -mt-1">TOURING COMPANY</span>
                    </div>

                    {/* Desktop Navigation Link Array */}
                    <div className="hidden md:flex space-x-10 text-xs font-semibold tracking-[0.2em] text-gray-400">
                        <a href="#about" className="hover:text-white hover:underline decoration-brandTeal decoration-2 underline-offset-8 transition-colors">ABOUT</a>
                        <a href="#events" className="hover:text-white hover:underline decoration-brandTeal decoration-2 underline-offset-8 transition-colors">EVENTS</a>
                        {/*<a href="#garage" className="hover:text-white hover:underline decoration-brandTeal decoration-2 underline-offset-8 transition-colors">GARAGE</a>*/}
                        {/*<a href="#merch" className="hover:text-white hover:underline decoration-brandTeal decoration-2 underline-offset-8 transition-colors">SHOP</a>*/}
                    </div>

                    {/* Call To Action Button with Neon Deck Glow */}
                    <div className="hidden md:block">
                        <button className="bg-brandTeal text-brandDark font-bold px-7 py-3 rounded-none tracking-[0.15em] text-xs hover:bg-white hover:text-brandDark transition-all duration-300 shadow-[0_0_20px_rgba(0,168,150,0.2)] hover:shadow-[0_0_35px_rgba(0,168,150,0.6)] uppercase">
                            Book An Experience
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-400 hover:text-brandTeal transition"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Navigation Dropdown */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-gray-900 bg-brandDark px-6 py-6 space-y-4">
                        <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold tracking-widest text-gray-300 py-2">ABOUT</a>
                        <a href="#events" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold tracking-widest text-gray-300 py-2">EVENTS</a>
                        {/*<a href="#garage" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold tracking-widest text-gray-300 py-2">GARAGE</a>*/}
                        <button className="w-full bg-brandTeal text-brandDark font-bold py-3 tracking-widest text-xs mt-2">
                            BOOK AN EXPERIENCE
                        </button>
                    </div>
                )}
            </nav>

            {/* FULL-SCREEN HERO SECTION */}
            <header className="relative h-[calc(100vh-6rem)] flex items-center justify-center overflow-hidden flex-shrink-0">
                {/* Immersive Backdrop featuring your selected black sports car asset with custom gradient layering */}
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{
                        backgroundImage: `
                          radial-gradient(circle at center, rgba(11, 15, 18, 0) 0%, rgba(11, 15, 18, 0.7) 85%),
                          linear-gradient(to bottom, rgba(11, 15, 18, 0.1), rgba(11, 15, 18, 1)), 
                          url('${heroImage}')
                          
                        `
                    }}
                />

                {/* Subdued tech crosshair detailing for high-end look */}
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:50px_50px]" />

                <div className="relative z-10 text-center max-w-5xl px-6 space-y-8">
                    <div className="inline-flex items-center gap-2 border border-brandTeal/30 bg-brandDark/80 backdrop-blur-md px-5 py-2 rounded-none text-[11px] font-bold tracking-[0.25em] text-brandTeal uppercase">
                        <span className="w-2 h-2 rounded-full bg-brandTeal animate-pulse" /> Now Booking For 2027 Season
                    </div>

                    <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)]">
                        DRIVE THE <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandTeal via-cyan-400 to-emerald-400 italic font-black">EXTRAORDINARY</span>
                    </h1>

                    <div className="w-16 h-[2px] bg-brandTeal mx-auto my-4 shadow-[0_0_10px_#00A896]" />

                    <p className="text-gray-300 tracking-[0.25em] text-xs md:text-sm max-w-xl mx-auto uppercase font-medium leading-loose drop-shadow-md">
                        Epic Roads. Unforgettable Moments. <br/>
                        <span className="text-white font-bold">Live to Drive. Drive to Live.</span>
                    </p>

                    <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
                        <button className="w-full border-2 border-brandTeal text-brandTeal font-bold px-9 py-4 tracking-[0.2em] text-xs bg-brandDark/40 backdrop-blur-sm hover:bg-brandTeal hover:text-brandDark transition-all duration-300 uppercase">
                            Explore Tours
                        </button>
                    </div>
                </div>
            </header>

            {/* CORE VALUE VALUE PROPOSITIONS GRID */}
            <section id="about" className="bg-brandDark py-24 border-y border-gray-900 z-10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feat, index) => (
                            <div key={index} className="flex flex-col items-center text-center p-8 bg-brandGray/30 border border-gray-900 rounded-none hover:border-brandTeal/40 transition-all duration-500 group">
                                <div className="mb-6 p-4 bg-brandDark rounded-none border border-gray-800 group-hover:border-brandTeal/50 transition-colors duration-300">
                                    {feat.icon}
                                </div>
                                <h3 className="text-xs font-black tracking-[0.2em] mb-3 text-gray-200 group-hover:text-brandTeal transition-colors">{feat.title}</h3>
                                <p className="text-xs text-gray-400 leading-relaxed max-w-[220px] font-medium">{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* UPCOMING DRIVES & EXPERIENCES */}
            <section id="events" className="py-28 max-w-7xl mx-auto px-6 z-10">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 gap-4">
                    <div>
                        <span className="text-brandTeal text-xs font-extrabold tracking-[0.3em] uppercase block mb-2">Next Departures</span>
                        <h2 className="text-3xl md:text-4xl font-black tracking-tight">UPCOMING EXPERIENCES</h2>
                    </div>
                    <a href="#all" className="text-xs font-bold text-brandTeal flex items-center gap-1 hover:text-white transition tracking-[0.2em] border-b border-brandTeal/30 pb-1">
                        VIEW ALL TOURS <ChevronRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {upcomingEvents.map((event) => (
                        <div
                            key={event.id}
                            className="group relative h-[420px] overflow-hidden rounded-none border border-gray-900 cursor-pointer shadow-2xl"
                        >
                            {/* Background Cover Image zoom on card hover */}
                            <div
                                className="absolute inset-0 bg-cover bg-center scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                                style={{ backgroundImage: `linear-gradient(to top, rgba(11,15,18,1) 10%, rgba(11,15,18,0.4) 50%, rgba(11,15,18,0.1) 100%), url('${event.image}')` }}
                            />

                            {/* Card Meta Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                                <div className="flex justify-between items-start">
                                    <span className="text-[11px] font-black tracking-[0.2em] text-brandDark bg-brandTeal px-4 py-1.5">
                                        {event.date}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    <span className="text-[10px] text-brandTeal tracking-widest font-bold block uppercase">{event.route}</span>
                                    <h3 className="text-2xl md:text-3xl font-black tracking-wide text-white group-hover:translate-x-1 transition-transform duration-300">{event.title}</h3>
                                    <div className="pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 text-xs font-bold tracking-widest text-gray-300">
                                        SECURE PASS <ChevronRight className="w-4 h-4 text-brandTeal" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* BRAND FOOTER UTILITY */}
            <footer className="bg-brandGray/20 border-t border-gray-900 py-16 text-center space-y-6 mt-auto z-10">
                <div className="flex justify-center space-x-6 text-gray-500">
                    {/* Instagram Inline SVG */}
                    <a href="#" className="hover:text-brandTeal transition" aria-label="Instagram">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                        </svg>
                    </a>
                    {/* Facebook Inline SVG */}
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
                    <a
                        href="https://thedrivetouringcompany.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-brandTeal text-xs font-black tracking-[0.4em] hover:text-white transition duration-300 uppercase block"
                    >
                        THEDRIVETOURINGCOMPANY.COM
                    </a>
                </div>
            </footer>

        </div>
    );
}
