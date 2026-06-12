const fs = require('fs');

let content = fs.readFileSync('resources/js/components/home/AnimatedLogo.tsx', 'utf8');

content = content.replace(/\{ mode \}: \{ mode: 'dual' \| 'passenger' \| 'cargo' \}/g, '');
content = content.replace(/className=\{\`absolute inset-0 transition-opacity duration-500 \$\{mode === 'cargo' \? 'opacity-0' : 'opacity-100'\}\`\}/g, 'className="navbar-logo-pass absolute inset-0 opacity-100"');
content = content.replace(/className=\{\`absolute inset-0 transition-opacity duration-500 \$\{mode === 'cargo' \? 'opacity-100' : 'opacity-0'\}\`\}/g, 'className="navbar-logo-cargo absolute inset-0 opacity-0"');

fs.writeFileSync('resources/js/components/home/AnimatedLogo.tsx', content);
console.log('updated AnimatedLogo');
