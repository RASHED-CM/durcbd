/**
 * DURC Bd - Core Application Engine Architecture
 * Multi-layer integration managing vector assets, state engine validation, 
 * secure transport payloads, and standalone WebGL rendering context pipelines.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Icon Layout Transforms
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Navigation State Watchdog Middleware
    const navBar = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navBar.classList.add('nav-scrolled');
        } else {
            navBar.classList.remove('nav-scrolled');
        }
    });

    // 3. Enterprise Registry Data Store Matrix
    const proprietaryRegistry = [
        {
            id: 'eduperse',
            name: 'EDUPERSE',
            themeColor: 'indigo',
            tagline: 'Next-Gen Educational Ecosystem',
            description: 'An all-in-one smart platform engineered for modern educational complexes, streamlining administration infrastructure, continuous live video learning pipelines, and deep predictive student success metrics.',
            icon: 'layers',
            features: ['Automated Grading AI Subsystems', 'Zero-Latency Virtual Classrooms', 'Cryptographic Parent-Teacher Hub Verification']
        },
        {
            id: 'mycommerce',
            name: 'MyCommerce',
            themeColor: 'emerald',
            tagline: 'Hyper-Scale Retail Engine',
            description: 'A headless e-commerce structural layout designed to safely process high concurrent traffic loads, fast multi-node transactional sync, and intelligent deep-learning recommendations engines.',
            icon: 'shopping-bag',
            features: ['Omnichannel Edge API Synchronization', '0.4s Global Edge Caching Response Time', 'Automated Predictive Inventory Control Routing']
        }
    ];

    // 4. Dynamic Product Interface Injection Engine
    const continuousGrid = document.getElementById('product-injection-grid');
    if (continuousGrid) {
        proprietaryRegistry.forEach(product => {
            const colorClass = product.themeColor === 'emerald' ? 'emerald' : 'indigo';
            const cardMarkup = `
                <div class="enterprise-card p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/80 hover:border-${colorClass}-500/30 transition-all duration-500 flex flex-col justify-between group shadow-2xl">
                    <div>
                        <div class="w-12 h-12 rounded-xl bg-slate-800/40 flex items-center justify-center mb-6 border border-slate-700/40 group-hover:scale-110 transition-all duration-300">
                            <i data-lucide="${product.icon}" class="w-6 h-6 text-${colorClass}-400"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-white mb-1 tracking-tight">${product.name}</h3>
                        <span class="text-xs font-semibold text-${colorClass}-400 tracking-wider uppercase block mb-4">${product.tagline}</span>
                        <p class="text-slate-400 text-sm leading-relaxed mb-6">${product.description}</p>
                        
                        <ul class="space-y-2.5 mb-8">
                            ${product.features.map(feat => `
                                <li class="flex items-start space-x-3 text-sm text-slate-300">
                                    <i data-lucide="check-circle-2" class="w-4 h-4 text-${colorClass}-500 mt-0.5 flex-shrink-0"></i>
                                    <span>${feat}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                    <button onclick="window.location.href='#contact'" class="w-full py-3 rounded-xl bg-slate-950 hover:bg-${colorClass}-600/10 text-slate-400 hover:text-${colorClass}-400 text-sm font-bold tracking-wide transition-all border border-slate-800/80 hover:border-${colorClass}-500/30">
                        Request Deployment Specs
                    </button>
                </div>
            `;
            continuousGrid.insertAdjacentHTML('beforeend', cardMarkup);
        });
        if (typeof lucide !== 'undefined') { lucide.createIcons(); }
    }

    // 5. RFQ Data Payload Form Interceptor to Secure WhatsApp API Endpoint
    const contactForm = document.getElementById('rfq-submission-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            
            // Extract raw interaction vectors
            const name = document.getElementById('form-client-name').value.trim();
            const email = document.getElementById('form-client-email').value.trim();
            const specs = document.getElementById('form-client-specs').value.trim();

            if(!name || !email || !specs) {
                alert('Verification Failure: All architecture variables must be assigned entries.');
                return;
            }

            // Construct structural payload string text for WhatsApp transport
            const targetWhatsAppLine = "880134600996";
            const stringPayload = `*DURC Bd Architecture Project Request*\n\n` +
                                  `*Client Identity:* ${name}\n` +
                                  `*Communication Node:* ${email}\n\n` +
                                  `*Operational Requirements Specifications:*\n${specs}`;

            const encryptedUriPayload = encodeURIComponent(stringPayload);
            const absoluteGatewayUrl = `https://wa.me/${targetWhatsAppLine}?text=${encryptedUriPayload}`;

            // Dispatch payload package directly inside safe sandbox viewport
            window.open(absoluteGatewayUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // 6. THREE.JS IMMERSIVE HIGH-PERFORMANCE INTERACTIVE GRAPHICS CORE
    const container = document.getElementById('three-canvas-container');
    if (container && typeof THREE !== 'undefined') {
        
        // Scene / Viewport Dimensions Initialization 
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 4.5;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Bounds performance on dense Retina displays
        container.appendChild(renderer.domElement);

        // Grid Matrix Creation Processing Loop
        const segmentParticlesCount = 3000;
        const matrixCoordinates = new Float32Array(segmentParticlesCount * 3);

        for(let idx = 0; idx < segmentParticlesCount * 3; idx++) {
            matrixCoordinates[idx] = (Math.random() - 0.5) * 9.5;
        }

        const particleGeomStructure = new THREE.BufferGeometry();
        particleGeomStructure.setAttribute('position', new THREE.BufferAttribute(matrixCoordinates, 3));

        // Shading Vector Material Styling Configurations
        const particleMaterialDefinition = new THREE.PointsMaterial({
            size: 0.013,
            color: '#4f46e5', // High-end Indigo match
            transparent: true,
            opacity: 0.75,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        const cloudMeshSystem = new THREE.Points(particleGeomStructure, particleMaterialDefinition);
        scene.add(cloudMeshSystem);

        // Interactive Tracking Vectors
        let crosshairX = 0;
        let crosshairY = 0;

        document.addEventListener('mousemove', (interactionEvent) => {
            crosshairX = (interactionEvent.clientX / window.innerWidth) - 0.5;
            crosshairY = (interactionEvent.clientY / window.innerHeight) - 0.5;
        });

        // Frame-Rate Independent Fluid Clock Subsystem
        const processingClock = new THREE.Clock();

        function renderPassPipeline() {
            requestAnimationFrame(renderPassPipeline);

            const timelineDelta = processingClock.getElapsedTime();

            // Perpetual Background Rotation Matrices Run Loop
            cloudMeshSystem.rotation.y = timelineDelta * 0.035;
            cloudMeshSystem.rotation.x = timelineDelta * 0.015;

            // Interpolation Tracking mechanics for seamless lag-free tracking updates
            cloudMeshSystem.rotation.y += (crosshairX * 0.35 - cloudMeshSystem.rotation.y) * 0.08;
            cloudMeshSystem.rotation.x += (-crosshairY * 0.35 - cloudMeshSystem.rotation.x) * 0.08;

            renderer.render(scene, camera);
        }

        // Initialize Rendering Cycle Execution Loop
        renderPassPipeline();

        // Screen Vector Pipeline Dynamic Re-scaling Hook 
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
});