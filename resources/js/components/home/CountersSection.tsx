import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const counters = [
    { value: 30, suffix: '+', label: 'Countries Served' },
    { value: 25, suffix: '+', label: 'Airline Partners' },
    { value: 10000, suffix: '+', label: 'Travel Trade Contacts', format: true },
    { value: 40, suffix: '+', label: 'Years of Experience' },
];

export default function CountersSection() {
    const container = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const elements = gsap.utils.toArray('.counter-value');
            
            elements.forEach((el: any, index) => {
                const target = counters[index].value;
                const counter = { val: 0 };
                
                gsap.to(counter, {
                    val: target,
                    duration: 2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: container.current,
                        start: 'top 80%',
                    },
                    onUpdate: function () {
                        const currentVal = Math.round(counter.val);
                        if (counters[index].format) {
                            el.innerHTML = currentVal.toLocaleString('en-US');
                        } else {
                            el.innerHTML = currentVal.toString();
                        }
                    },
                });
            });

            gsap.fromTo(
                '.counter-item',
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: container.current,
                        start: 'top 80%',
                    },
                }
            );
        },
        { scope: container }
    );

    return (
        <section ref={container} className="relative z-10 border-y border-gray-200 bg-white py-16">
            <div className="mx-auto max-w-[1400px] px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                    {counters.map((counter, index) => (
                        <div
                            key={index}
                            className={`counter-item flex flex-col items-center justify-center py-8 text-center border-gray-200 ${
                                index !== 3 ? 'border-b lg:border-b-0 lg:border-r' : 'lg:border-r-0'
                            } ${
                                index === 2 ? 'md:border-b-0' : ''
                            } ${
                                index % 2 === 0 ? 'md:border-r' : ''
                            }`}
                        >
                            <div className="text-font mb-2 flex items-center justify-center font-sans text-5xl font-normal md:text-[64px]">
                                <span className="counter-value">{counter.value}</span>
                                <span>{counter.suffix}</span>
                            </div>
                            <div className="text-font font-sans text-base md:text-lg">{counter.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
