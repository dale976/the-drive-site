import { useState } from 'react';
import LandingPage from './pages/LandingPage.jsx';
import AboutPage from './pages/AboutPage.jsx';

export default function App() {
    // Simple navigation engine state
    const [currentPage, setCurrentPage] = useState('home');

    return (
        <>
            {/* Dynamic Page Render injection */}
            {currentPage === 'home' && <LandingPage />}
            {currentPage === 'about' && <AboutPage />}

            {/* Quick Debug Utility Floating Controller */}
            <div className="fixed bottom-4 left-4 z-50 bg-black/80 border border-gray-800 p-2 flex gap-2 backdrop-blur-md">
                <button
                    onClick={() => setCurrentPage('home')}
                    className={`px-3 py-1 text-[10px] font-bold tracking-widest uppercase border ${currentPage === 'home' ? 'bg-brandTeal text-black border-brandTeal' : 'text-gray-400 border-gray-800'}`}
                >
                    View Landing
                </button>
                <button
                    onClick={() => setCurrentPage('about')}
                    className={`px-3 py-1 text-[10px] font-bold tracking-widest uppercase border ${currentPage === 'about' ? 'bg-brandTeal text-black border-brandTeal' : 'text-gray-400 border-gray-800'}`}
                >
                    View About
                </button>
            </div>
        </>
    );
}
