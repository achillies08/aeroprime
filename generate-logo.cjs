const fs = require('fs');

function convertSvgToReact(svgString, prefix) {
  return svgString
    .replace(/<\?xml.*?\?>/, '')
    .replace(/xmlns:xlink/g, 'xmlnsXlink')
    .replace(/xml:space/g, 'xmlSpace')
    .replace(/class=/g, 'className=')
    .replace(/clip-path=/g, 'clipPath=')
    .replace(/clip-rule=/g, 'clipRule=')
    .replace(/fill-rule=/g, 'fillRule=')
    .replace(/fill-opacity=/g, 'fillOpacity=')
    .replace(/stroke-width=/g, 'strokeWidth=')
    .replace(/stroke-miterlimit=/g, 'strokeMiterlimit=')
    .replace(/stroke-linecap=/g, 'strokeLinecap=')
    .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
    .replace(/stroke-dasharray=/g, 'strokeDasharray=')
    .replace(/stroke-dashoffset=/g, 'strokeDashoffset=')
    .replace(/stop-color=/g, 'stopColor=')
    .replace(/stop-opacity=/g, 'stopOpacity=')
    .replace(/vector-effect=/g, 'vectorEffect=')
    .replace(/id="([a-zA-Z0-9_-]+)"/g, 'id="'+prefix+'-$1"')
    .replace(/url\(#([a-zA-Z0-9_-]+)\)/g, 'url(#'+prefix+'-$1)')
    .replace(/width="[0-9.]+"/g, 'width="100%"')
    .replace(/height="[0-9.]+"/g, 'height="100%"');
}

const passenger = fs.readFileSync('public/images/passenger.svg', 'utf8');
const cargo = fs.readFileSync('public/images/cargo-logo.svg', 'utf8');

const reactComponent = `
import React from 'react';

export default function AnimatedLogo({ mode }: { mode: 'dual' | 'passenger' | 'cargo' }) {
    return (
        <div className="relative h-8 md:h-10 w-48 md:w-64 flex items-center">
            <div className={\`absolute inset-0 transition-opacity duration-500 \${mode === 'cargo' ? 'opacity-0' : 'opacity-100'}\`}>
                ${convertSvgToReact(passenger, 'pass')}
            </div>
            <div className={\`absolute inset-0 transition-opacity duration-500 \${mode === 'cargo' ? 'opacity-100' : 'opacity-0'}\`}>
                ${convertSvgToReact(cargo, 'cargo')}
            </div>
        </div>
    );
}
`;

fs.writeFileSync('resources/js/components/home/AnimatedLogo.tsx', reactComponent);
console.log('Created AnimatedLogo.tsx');
