
const canvas = document.getElementById("ambientCanvas");
const ctx = canvas?.getContext("2d");

if (canvas && ctx) {
    let width = 0;
    let height = 0;
    let particles = [];
    let animationId;
    let mouse = { x: -1000, y: -1000 };

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.min(
            width < 600 ? 30 : Math.floor(width * height / 18000),
            70
        );

        particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            radius: Math.random() * 2 + 0.7,
            color: Math.random() > 0.5 ? "#a855f7" : "#39ff88"
        }));

        draw();
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        // Hafif mor ve yeşil ışık parıltıları
        const purpleGlow = ctx.createRadialGradient(
            width * 0.2, height * 0.3, 0,
            width * 0.2, height * 0.3, width * 0.45
        );

        purpleGlow.addColorStop(0, "rgba(168, 85, 247, 0.055)");
        purpleGlow.addColorStop(1, "rgba(168, 85, 247, 0)");

        ctx.fillStyle = purpleGlow;
        ctx.fillRect(0, 0, width, height);

        const greenGlow = ctx.createRadialGradient(
            width * 0.85, height * 0.75, 0,
            width * 0.85, height * 0.75, width * 0.4
        );

        greenGlow.addColorStop(0, "rgba(57, 255, 136, 0.035)");
        greenGlow.addColorStop(1, "rgba(57, 255, 136, 0)");

        ctx.fillStyle = greenGlow;
        ctx.fillRect(0, 0, width, height);

        // Parçacıkları çiz
        particles.forEach((p, i) => {
            if (!reducedMotion) {
                p.x += p.vx;
                p.y += p.vy;

                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const distance = Math.hypot(dx, dy);

                if (distance < 130 && distance > 0) {
                    p.x -= dx * 0.00035;
                    p.y -= dy * 0.00035;
                }

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                p.x = Math.max(0, Math.min(width, p.x));
                p.y = Math.max(0, Math.min(height, p.y));
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = 0.55;
            ctx.fill();
            ctx.globalAlpha = 1;

            // Yakın parçacıklar arasında ince bağlantılar
            for (let j = i + 1; j < particles.length; j++) {
                const other = particles[j];
                const distance = Math.hypot(
                    p.x - other.x,
                    p.y - other.y
                );

                if (distance < 105) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(other.x, other.y);
                    ctx.strokeStyle = p.color;
                    ctx.globalAlpha = (1 - distance / 105) * 0.12;
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                    ctx.globalAlpha = 1;
                }
            }
        });

        if (!reducedMotion) {
            animationId = requestAnimationFrame(draw);
        }
    }

    window.addEventListener("resize", resizeCanvas);

    window.addEventListener("mousemove", (event) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    });

    window.addEventListener("mouseout", (event) => {
        if (!event.relatedTarget) {
            mouse.x = -1000;
            mouse.y = -1000;
        }
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else if (!reducedMotion) {
            draw();
        }
    });

    resizeCanvas();
}
