import { useEffect, useRef } from 'react';

// One dot grid for the whole site: a single fixed canvas behind every
// section, so the background is continuous and never restarts between
// pages or sections. The grid is drawn once, static, with no pointer
// tracking and no animation loop, when reduced motion is on or the device
// is touch-only (phones/tablets): there is no mouse to follow there, and
// skipping the physics loop saves battery. The interactive repulsion runs
// only on devices with a real mouse.
const MagneticDotBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        // Touch devices have no persistent pointer to react to; keep the
        // grid static there (no tracking, no rAF loop).
        const isTouch = window.matchMedia('(pointer: coarse)').matches;
        const staticGrid = reduced || isTouch;
        let animationFrameId;
        let dots = [];
        const mouse = { x: -1000, y: -1000 };
        const DOT_RADIUS = 1.5;
        const GRID_SPACING = 35; // Spacing between dots
        const INFLUENCE_RADIUS = 150; // Distance to react to mouse
        const STIFFNESS = 0.1; // Speed of return
        const DAMPING = 0.85; // Bounciness

        const initDots = () => {
            dots = [];
            for (let x = 0; x < window.innerWidth; x += GRID_SPACING) {
                for (let y = 0; y < window.innerHeight; y += GRID_SPACING) {
                    dots.push({
                        x: x,
                        y: y,
                        originX: x,
                        originY: y,
                        vx: 0,
                        vy: 0
                    });
                }
            }
        };

        const paint = () => {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            ctx.fillStyle = '#111827'; // Gray-900 color
            dots.forEach(dot => {
                ctx.beginPath();
                ctx.arc(dot.x, dot.y, DOT_RADIUS, 0, Math.PI * 2);
                ctx.fill();
            });
        };

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            initDots();
            if (staticGrid) paint(); else wake();
        };

        let lastMove = 0, running = false;
        const draw = () => {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            ctx.fillStyle = '#111827'; // Gray-900 color

            let energy = 0;
            dots.forEach(dot => {
                // Distance from mouse
                const dx = mouse.x - dot.x;
                const dy = mouse.y - dot.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                // Force Vector
                let forceX = 0;
                let forceY = 0;

                if (distance < INFLUENCE_RADIUS) {
                    const force = (INFLUENCE_RADIUS - distance) / INFLUENCE_RADIUS;
                    const angle = Math.atan2(dy, dx);
                    // Move AWAY from mouse (Repulsion)
                    forceX = -Math.cos(angle) * force * 15;
                    forceY = -Math.sin(angle) * force * 15;
                }

                // Spring back to origin
                const springX = (dot.originX - dot.x) * STIFFNESS;
                const springY = (dot.originY - dot.y) * STIFFNESS;

                // Physics update
                dot.vx += forceX + springX;
                dot.vy += forceY + springY;

                // Friction
                dot.vx *= DAMPING;
                dot.vy *= DAMPING;

                dot.x += dot.vx;
                dot.y += dot.vy;
                energy += Math.abs(dot.vx) + Math.abs(dot.vy) + Math.abs(dot.originX - dot.x) + Math.abs(dot.originY - dot.y);

                // Draw Dot
                ctx.beginPath();
                ctx.arc(dot.x, dot.y, DOT_RADIUS, 0, Math.PI * 2);
                ctx.fill();
            });

            // stop drawing once the dots have settled and the pointer is still
            if (energy < 0.5 && performance.now() - lastMove > 600) { running = false; return; }
            animationFrameId = requestAnimationFrame(draw);
        };
        function wake() { lastMove = performance.now(); if (!running) { running = true; animationFrameId = requestAnimationFrame(draw); } }

        // The canvas is fixed to the viewport, so pointer coordinates are
        // already in canvas space.
        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
            wake();
        };

        // When the mouse leaves the window, clear the influence point so
        // displaced dots spring back to the grid.
        const handlePointerEnd = () => {
            mouse.x = -1000;
            mouse.y = -1000;
            wake();
        };

        window.addEventListener('resize', resize);
        if (!staticGrid) {
            window.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseleave', handlePointerEnd); // cursor left the window: settle
        }

        resize();

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handlePointerEnd);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="fixed inset-0 z-0 w-full h-full pointer-events-none opacity-40 mix-blend-darken"
        />
    );
};

export default MagneticDotBackground;
