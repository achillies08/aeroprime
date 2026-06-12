import { Head } from '@inertiajs/react';
import HeroSection from '@/components/home/HeroSection';
import CountersSection from '@/components/home/CountersSection';
import MapSection from '@/components/home/MapSection';
import FrontendLayout from '@/layouts/FrontendLayout';

export default function Welcome() {
    return (
        <FrontendLayout>
            <Head title="Aeroprime - Elevating Aviation Services" />
            <HeroSection />
            <CountersSection />
            <MapSection />
        </FrontendLayout>
    );
}
