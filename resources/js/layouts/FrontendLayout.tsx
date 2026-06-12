import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/home/Navbar';

// Register plugins
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother, useGSAP);
}

interface FrontendLayoutProps {
    children: React.ReactNode;
}

export default function FrontendLayout({ children }: FrontendLayoutProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Initialize ScrollSmoother for smooth premium scrolling
        const smoother = ScrollSmoother.create({
            wrapper: '#smooth-wrapper',
            content: '#smooth-content',
            smooth: 1.5,
            effects: true,
            smoothTouch: 0.1,
        });
        
        return () => {
            smoother.kill();
        };
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="frontend-layout min-h-screen bg-light text-font font-sans">
            <Navbar />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    {/* Main Content Area */}
                    <main>
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
