'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function GlimpsesPopup() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const dismissed = localStorage.getItem('glimpsesGalleryPopupDismissed');
        if (!dismissed) {
            const timer = setTimeout(() => setIsVisible(true), 2500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleDismiss = () => {
        setIsVisible(false);
        localStorage.setItem('glimpsesGalleryPopupDismissed', 'true');
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 max-w-sm w-[calc(100%-2rem)] flex flex-col gap-4">
            {/* INGARSS 2026 GLIMPSES - PHOTO GALLERY POPUP */}
            <div className="bg-white border-[3px] border-black shadow-[8px_8px_0_black] p-5 relative transition-transform duration-300">
                <button
                    onClick={handleDismiss}
                    className="absolute top-2 right-2 p-1 hover:bg-black/5 rounded-full transition-colors"
                    aria-label="Close"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div className="flex gap-4 items-start pr-4">
                    <div className="flex-shrink-0 bg-[var(--gold)] w-10 h-10 flex items-center justify-center border-2 border-black rounded-full shadow-[2px_2px_0_black]">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="square">
                            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                            <circle cx="12" cy="13" r="4"></circle>
                        </svg>
                    </div>
                    <div>
                        <h3 className="font-extrabold text-lg leading-tight mb-1 text-black">InGARSS 2026 Glimpses are Live!</h3>
                        <div className="text-sm opacity-80 mb-3 text-black space-y-2">
                            <p>Relive the moments — day-wise photo albums from the symposium are now available.</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/#glimpses"
                                onClick={handleDismiss}
                                className="bg-white text-black text-xs font-bold px-3 py-1.5 border-2 border-black hover:-translate-y-0.5 hover:shadow-[2px_2px_0_black] transition-all"
                            >
                                View Photos
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
