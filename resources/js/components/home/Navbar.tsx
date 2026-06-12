import { Link } from '@inertiajs/react';

export default function Navbar() {
    return (
        <nav className="absolute left-0 top-0 z-50 flex w-full items-center justify-between px-8 py-8 md:px-16">
            <Link href="/" className="relative flex h-8 w-[180px] items-center md:h-10 md:w-[220px]">
                {/* Default/Passenger Logo */}
                <img
                    src="/images/passenger.svg"
                    alt="Aeroprime Passenger"
                    className="navbar-logo-passenger absolute left-0 top-0 h-full w-full object-contain object-left"
                />
                {/* Cargo Logo */}
                <img
                    src="/images/cargo-logo.svg"
                    alt="Aeroprime Cargo"
                    className="navbar-logo-cargo absolute left-0 top-0 h-full w-full object-contain object-left opacity-0"
                />
            </Link>
            <div className="hidden items-center gap-10 font-sans text-[13px] font-semibold tracking-widest text-[#132A3C] uppercase md:flex">
                <Link href="/" className="hover:text-passenger-deep-orange transition-colors">
                    Home
                </Link>
                <Link href="/services" className="hover:text-passenger-deep-orange transition-colors">
                    Services
                </Link>
                <Link href="/blogs" className="hover:text-passenger-deep-orange transition-colors">
                    Blogs
                </Link>
                <Link href="/contact" className="hover:text-passenger-deep-orange transition-colors">
                    Contact Us
                </Link>
            </div>
            
            {/* Mobile Menu Icon (Placeholder for now) */}
            <button className="md:hidden text-[#132A3C]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
            </button>
        </nav>
    );
}
