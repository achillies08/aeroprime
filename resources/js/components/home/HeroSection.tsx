import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, useState } from 'react';

type Mode = 'dual' | 'passenger' | 'cargo';

export default function HeroSection() {
    const container = useRef<HTMLDivElement>(null);
    const [mode, setMode] = useState<Mode>('dual');

    // Entrance Animation
    useGSAP(
        () => {
            const tl = gsap.timeline();

            if (mode === 'dual') {
                tl.fromTo('.hero-bg-dual', { scale: 1.05, opacity: 0 }, { scale: 0.85, opacity: 1, duration: 1.5, ease: 'power2.out' })
                    .fromTo('.hero-overlay', { opacity: 0 }, { opacity: 0.85, duration: 1 }, '-=1')
                    .fromTo('.hero-content-dual', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }, '-=0.5')
                    .fromTo(
                        '.hero-switcher',
                        { scale: 0, opacity: 0 },
                        {
                            scale: 1,
                            opacity: 1,
                            duration: 0.8,
                            onComplete: () => {
                                // Breathing effect for switcher
                                gsap.to('.hero-switcher', {
                                    scale: 1.02,
                                    duration: 2,
                                    repeat: -1,
                                    yoyo: true,
                                    ease: 'linear',
                                });
                            },
                        },
                        '-=0.5',
                    );

                // Translating effect for the scroll arrow
                gsap.to('.arrow-down', {
                    y: 4,
                    duration: 0.8,
                    repeat: -1,
                    yoyo: true,
                    ease: 'power1.inOut',
                });
            }
        },
        { scope: container, dependencies: [] },
    );

    // Handle Switcher click
    const handleSwitch = (newMode: 'dual' | 'passenger' | 'cargo') => {
        if (mode === newMode) return;
        setMode(newMode);

        // Plane animations
        gsap.to('.plane-path', {
            rotation: newMode === 'cargo' ? -90 : newMode === 'passenger' ? 90 : 0,
            color: newMode === 'cargo' ? 'var(--color-cargo-deep-blue)' : newMode === 'passenger' ? 'var(--color-passenger-deep-orange)' : '#132A3C',
            duration: 0.5,
            ease: 'power2.inOut',
            transformOrigin: '50% 50%',
        });

        gsap.to('.plane-circle', {
            stroke: newMode === 'cargo' ? 'var(--color-cargo-deep-blue)' : newMode === 'passenger' ? 'var(--color-passenger-deep-orange)' : '#132A3C',
            duration: 0.5,
            ease: 'power2.inOut',
        });

        // Track lines animations
        gsap.to('.track-left, .dot-left', {
            stroke: newMode === 'cargo' ? 'var(--color-cargo-deep-blue)' : '#132A3C',
            fill: newMode === 'cargo' ? 'var(--color-cargo-deep-blue)' : '#132A3C',
            duration: 0.5,
        });

        gsap.to('.track-right, .dot-right', {
            stroke: newMode === 'passenger' ? 'var(--color-passenger-deep-orange)' : '#132A3C',
            fill: newMode === 'passenger' ? 'var(--color-passenger-deep-orange)' : '#132A3C',
            duration: 0.5,
        });

        // Navbar Logo animations (Fancy Transition)
        if (newMode === 'cargo') {
            gsap.to('.navbar-logo-passenger', { y: -15, opacity: 0, scale: 0.95, duration: 0.3, ease: 'power2.in' });
            gsap.fromTo('.navbar-logo-cargo', 
                { y: 15, scale: 1.05 }, 
                { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)', delay: 0.15 }
            );
        } else {
            // 'dual' and 'passenger' modes default to the passenger logo
            gsap.to('.navbar-logo-cargo', { y: 15, opacity: 0, scale: 0.95, duration: 0.3, ease: 'power2.in' });
            gsap.fromTo('.navbar-logo-passenger', 
                { y: -15, scale: 1.05 }, 
                { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)', delay: 0.15 }
            );
        }

        // Crossfade Content
        const modes = ['dual', 'passenger', 'cargo'];
        modes.forEach((m) => {
            if (m === newMode) {
                gsap.to(`.hero-content-${m}`, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', pointerEvents: 'auto' });
                gsap.to(`.hero-bg-${m}`, { opacity: 1, duration: 1 });
            } else {
                gsap.to(`.hero-content-${m}`, { opacity: 0, y: -20, duration: 0.5, pointerEvents: 'none' });
                gsap.to(`.hero-bg-${m}`, { opacity: 0, duration: 1 });
            }
        });
    };

    return (
        <section ref={container} className="bg-accent relative flex h-screen w-full items-center justify-center overflow-hidden font-sans">
            {/* Backgrounds */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/images/hero/dual-bg.png"
                    alt="Aeroprime"
                    className="hero-bg-dual absolute inset-0 h-full w-full scale-85 object-cover object-center"
                />
                <img
                    src="/images/hero/passenger.png"
                    alt="Passenger"
                    className="hero-bg-passenger absolute inset-0 h-full w-full scale-85 object-cover opacity-0"
                />
                <img
                    src="/images/hero/cargo.png"
                    alt="Cargo"
                    className="hero-bg-cargo absolute inset-0 h-full w-full scale-85 object-cover opacity-0"
                />
                <div className="hero-overlay from-accent to-accent/60 absolute inset-0 bg-gradient-to-b opacity-0"></div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 flex h-full w-full flex-col justify-center">
                {/* Dual Mode Content */}
                <div
                    className={`hero-content-dual absolute top-1/2 left-1/2 w-full max-w-5xl -translate-x-1/2 -translate-y-1/2 px-6 text-center ${mode !== 'dual' ? 'pointer-events-none' : ''}`}
                >
                    <h1 className="text-font mb-4 font-sans text-4xl leading-[1.2] font-normal tracking-tight md:text-[64px]">
                        Your <span className="text-passenger-deep-orange">Commercial Engine</span> for{' '}
                        <span className="text-cargo-deep-blue">Global Expansion</span>.
                    </h1>
                    <h2 className="text-font mb-10 font-sans text-4xl leading-[1.2] font-normal tracking-tight md:text-[64px]">From Day One.</h2>
                    <div className="mx-auto inline-block">
                        <svg width="64" height="64" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M16.6076 2.94397H15.3596C12.7036 2.94397 10.5596 5.11997 10.5596 7.77597V15.904C10.5596 18.56 12.7356 20.736 15.3916 20.736H16.6396C19.2956 20.736 21.4396 18.56 21.4396 15.904V7.77597C21.4396 5.11997 19.2956 2.94397 16.6076 2.94397ZM20.4796 15.904C20.4796 18.048 18.7516 19.776 16.6076 19.776H15.3596C13.2156 19.776 11.4876 18.048 11.4876 15.904V7.77597C11.4876 5.63197 13.2156 3.90397 15.3596 3.90397H16.6076C18.7516 3.90397 20.4796 5.63197 20.4796 7.77597V15.904Z"
                                fill="#132A3C"
                            />
                            <path
                                className="arrow-down"
                                d="M15.9994 6.59198C15.7434 6.59198 15.5194 6.81598 15.5194 7.07198V10.496C15.5194 10.752 15.7434 10.976 15.9994 10.976C16.2554 10.976 16.4794 10.752 16.4794 10.496V7.07198C16.4794 6.78398 16.2554 6.59198 15.9994 6.59198ZM17.9514 25.92L16.4794 27.392V23.104C16.4794 22.848 16.2554 22.624 15.9994 22.624C15.7434 22.624 15.5194 22.848 15.5194 23.104V27.424L14.0474 25.92C13.8554 25.728 13.5674 25.728 13.3754 25.92C13.1834 26.112 13.1834 26.4 13.3754 26.592L15.6794 28.896C15.7114 28.928 15.7754 28.992 15.8394 28.992C15.9034 29.024 15.9674 29.024 15.9994 29.024C16.0314 29.024 16.1274 29.024 16.1594 28.992C16.2234 28.96 16.2874 28.928 16.3194 28.896L18.6234 26.592C18.8154 26.4 18.8154 26.112 18.6234 25.92C18.4314 25.728 18.1434 25.76 17.9514 25.92Z"
                                fill="#132A3C"
                            />
                        </svg>
                    </div>
                </div>

                {/* Passenger Mode Content */}
                <div
                    className={`hero-content-passenger absolute top-1/2 left-1/2 w-full max-w-5xl -translate-x-1/2 -translate-y-1/2 px-6 text-center opacity-0 ${mode === 'passenger' ? 'pointer-events-auto z-10' : 'pointer-events-none z-0'}`}
                >
                    <div className="text-passenger-deep-orange mb-6 text-sm font-semibold tracking-widest uppercase">
                        INDIA'S LEADING AVIATION GSA
                    </div>
                    <h1 className="text-font mb-4 font-sans text-4xl leading-[1.2] font-normal tracking-tight md:text-[64px]">
                        Strategic passenger operations.
                    </h1>
                    <h2 className="text-passenger-deep-orange mb-10 font-sans text-4xl leading-[1.2] font-normal tracking-tight md:text-[64px]">
                        Built for Growth.
                    </h2>
                    <div className="mx-auto inline-block">
                        <svg width="64" height="64" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M16.6076 2.94397H15.3596C12.7036 2.94397 10.5596 5.11997 10.5596 7.77597V15.904C10.5596 18.56 12.7356 20.736 15.3916 20.736H16.6396C19.2956 20.736 21.4396 18.56 21.4396 15.904V7.77597C21.4396 5.11997 19.2956 2.94397 16.6076 2.94397ZM20.4796 15.904C20.4796 18.048 18.7516 19.776 16.6076 19.776H15.3596C13.2156 19.776 11.4876 18.048 11.4876 15.904V7.77597C11.4876 5.63197 13.2156 3.90397 15.3596 3.90397H16.6076C18.7516 3.90397 20.4796 5.63197 20.4796 7.77597V15.904Z"
                                fill="#132A3C"
                            />
                            <path
                                className="arrow-down"
                                d="M15.9994 6.59198C15.7434 6.59198 15.5194 6.81598 15.5194 7.07198V10.496C15.5194 10.752 15.7434 10.976 15.9994 10.976C16.2554 10.976 16.4794 10.752 16.4794 10.496V7.07198C16.4794 6.78398 16.2554 6.59198 15.9994 6.59198ZM17.9514 25.92L16.4794 27.392V23.104C16.4794 22.848 16.2554 22.624 15.9994 22.624C15.7434 22.624 15.5194 22.848 15.5194 23.104V27.424L14.0474 25.92C13.8554 25.728 13.5674 25.728 13.3754 25.92C13.1834 26.112 13.1834 26.4 13.3754 26.592L15.6794 28.896C15.7114 28.928 15.7754 28.992 15.8394 28.992C15.9034 29.024 15.9674 29.024 15.9994 29.024C16.0314 29.024 16.1274 29.024 16.1594 28.992C16.2234 28.96 16.2874 28.928 16.3194 28.896L18.6234 26.592C18.8154 26.4 18.8154 26.112 18.6234 25.92C18.4314 25.728 18.1434 25.76 17.9514 25.92Z"
                                fill="#132A3C"
                            />
                        </svg>
                    </div>
                </div>

                {/* Cargo Mode Content */}
                <div
                    className={`hero-content-cargo absolute top-1/2 left-1/2 w-full max-w-5xl -translate-x-1/2 -translate-y-1/2 px-6 text-center opacity-0 ${mode === 'cargo' ? 'pointer-events-auto z-10' : 'pointer-events-none z-0'}`}
                >
                    <div className="text-cargo-deep-blue mb-6 text-sm font-semibold tracking-widest uppercase">INDIA'S LEADING AVIATION GSA</div>
                    <h1 className="text-font mb-4 font-sans text-4xl leading-[1.2] font-normal tracking-tight md:text-[64px]">
                        Strategic cargo operations.
                    </h1>
                    <h2 className="text-cargo-deep-blue mb-10 font-sans text-4xl leading-[1.2] font-normal tracking-tight md:text-[64px]">
                        Built for Growth.
                    </h2>
                    <div className="mx-auto inline-block">
                        <svg width="64" height="64" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M16.6076 2.94397H15.3596C12.7036 2.94397 10.5596 5.11997 10.5596 7.77597V15.904C10.5596 18.56 12.7356 20.736 15.3916 20.736H16.6396C19.2956 20.736 21.4396 18.56 21.4396 15.904V7.77597C21.4396 5.11997 19.2956 2.94397 16.6076 2.94397ZM20.4796 15.904C20.4796 18.048 18.7516 19.776 16.6076 19.776H15.3596C13.2156 19.776 11.4876 18.048 11.4876 15.904V7.77597C11.4876 5.63197 13.2156 3.90397 15.3596 3.90397H16.6076C18.7516 3.90397 20.4796 5.63197 20.4796 7.77597V15.904Z"
                                fill="#132A3C"
                            />
                            <path
                                className="arrow-down"
                                d="M15.9994 6.59198C15.7434 6.59198 15.5194 6.81598 15.5194 7.07198V10.496C15.5194 10.752 15.7434 10.976 15.9994 10.976C16.2554 10.976 16.4794 10.752 16.4794 10.496V7.07198C16.4794 6.78398 16.2554 6.59198 15.9994 6.59198ZM17.9514 25.92L16.4794 27.392V23.104C16.4794 22.848 16.2554 22.624 15.9994 22.624C15.7434 22.624 15.5194 22.848 15.5194 23.104V27.424L14.0474 25.92C13.8554 25.728 13.5674 25.728 13.3754 25.92C13.1834 26.112 13.1834 26.4 13.3754 26.592L15.6794 28.896C15.7114 28.928 15.7754 28.992 15.8394 28.992C15.9034 29.024 15.9674 29.024 15.9994 29.024C16.0314 29.024 16.1274 29.024 16.1594 28.992C16.2234 28.96 16.2874 28.928 16.3194 28.896L18.6234 26.592C18.8154 26.4 18.8154 26.112 18.6234 25.92C18.4314 25.728 18.1434 25.76 17.9514 25.92Z"
                                fill="#132A3C"
                            />
                        </svg>
                    </div>
                </div>

                {/* Switcher */}
                <div className="hero-switcher absolute bottom-20 left-1/2 z-20 flex -translate-x-1/2 cursor-pointer items-center gap-4">
                    <button
                        onClick={() => handleSwitch('cargo')}
                        className={`relative z-10 w-[140px] rounded-full py-2 text-right font-medium tracking-wide uppercase transition-colors ${mode === 'cargo' ? 'text-cargo-deep-blue' : 'text-font hover:text-cargo-blue'}`}
                    >
                        CARGO
                    </button>
                    <div className="relative">
                        <div onClick={() => handleSwitch('dual')} className="plane-icon pointer-events-auto">
                            <svg width="278" height="52" viewBox="0 0 278 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                                {/* Left track */}
                                <circle className="dot-left" cx="5.333" cy="26" r="5.333" fill="#132A3C" />
                                <line className="track-left" x1="5.333" y1="26" x2="107" y2="26" stroke="#132A3C" strokeWidth="2" />

                                {/* Right track */}
                                <circle className="dot-right" cx="272.667" cy="26" r="5.333" fill="#132A3C" />
                                <line className="track-right" x1="171" y1="26" x2="272.667" y2="26" stroke="#132A3C" strokeWidth="2" />

                                {/* Center Handle Background */}
                                <rect className="plane-circle" x="115" y="2" width="48" height="48" rx="24" stroke="#132A3C" strokeWidth="4" />

                                {/* Plane Icon */}
                                <path
                                    className="plane-path text-[#132A3C]"
                                    d="M154.38 34.1498V30.8827L141.619 20.4394C141.658 17.687 141.655 14.9028 141.576 12.0641C141.434 8.71016 140.263 5.99997 139 5.99997C137.738 5.99997 136.567 8.71016 136.424 12.0641C136.346 14.9028 136.343 17.6871 136.382 20.4394L123.62 30.8828V34.1499L136.59 28.2234C136.753 32.6398 136.952 37.016 137.095 41.4172L133.147 43.8426V46L139 44.8672L144.853 46V43.8426L140.906 41.4172C141.048 37.016 141.247 32.6398 141.411 28.2234L154.38 34.1498Z"
                                    fill="currentColor"
                                />
                            </svg>
                        </div>
                    </div>
                    <button
                        onClick={() => handleSwitch('passenger')}
                        className={`relative z-10 w-[140px] rounded-full py-2 text-left font-medium tracking-wide uppercase transition-colors ${mode === 'passenger' ? 'text-passenger-deep-orange' : 'text-font hover:text-passenger-orange'}`}
                    >
                        PASSENGER
                    </button>
                </div>
            </div>
        </section>
    );
}
