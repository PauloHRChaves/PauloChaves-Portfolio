declare const tsParticles: any;
declare const loadSlim: any;
declare const gsap: any;
declare const ScrollTrigger: any;
declare const TextPlugin: any;

if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

window.onbeforeunload = () => {
    window.scrollTo(0, 0);
};

gsap.registerPlugin(ScrollTrigger, TextPlugin);

interface WarpParticle { x: number; y: number; z: number; }
let warpSpeed = 0.5;

const initWarp = (): void => {
    const canvas = document.getElementById('warp-canvas') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d')!;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let stars: WarpParticle[] = Array.from({ length: 120 }, () => ({
        x: (Math.random() - 0.5) * canvas.width * 4,
        y: (Math.random() - 0.5) * canvas.height * 4,
        z: Math.random() * canvas.width
    }));

    function animate(): void {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = 'white';
        ctx.fillStyle = 'white';
        ctx.lineWidth = 3;

        stars.forEach(p => {
            // Cálculo da posição atual
            const factor = 200 / p.z;
            const x = p.x * factor + canvas.width / 2;
            const y = p.y * factor + canvas.height / 2;

            // Cálculo da posição anterior (o rastro)
            const prevZ = p.z + warpSpeed * 2; 
            const prevFactor = 200 / prevZ;
            const prevX = p.x * prevFactor + canvas.width / 2;
            const prevY = p.y * prevFactor + canvas.height / 2;

            // Desenho do Rastro
            ctx.beginPath();
            ctx.moveTo(prevX, prevY);
            ctx.lineTo(x, y);
            ctx.stroke();

            // Desenho da "Cabeça" da estrela
            ctx.beginPath();
            ctx.arc(x, y, Math.min(1.5 + (factor * 0.2), 4), 0, Math.PI * 2);
            ctx.fill();

            // Atualização da posição
            p.z -= warpSpeed;
            if (p.z <= 0) p.z = canvas.width;
        });
        
        requestAnimationFrame(animate);
    }
    animate();
};

async function initParticles() {
  await loadSlim(tsParticles);

  await tsParticles.load("tsparticles", {
    detectRetina: true,
    fpsLimit: 120,
    interactivity: {
      detectsOn: "window",
      events: {
        onHover: {
          enable: false,
          mode: "grab",
          parallax: {
            enable: false,
            force: 200,
            smooth: 10,
          },
        },
        resize: true,
      },
      modes: {
        grab: {
          distance: 200,
          links: { opacity: 1 },
        },
      },
    },
    particles: {
      number: {
        value: 120,
        density: {
          enable: true,
          width: 1920,
          height: 1080,
        },
      },
      color: { value: "#ffffff" },
      shape: { type: "square" },
      opacity: {
        value: { min: 0.1, max: 0.5 },
        animation: {
          enable: true,
          speed: 1,
          sync: false,
        },
      },
      size: {
        value: { min: 1, max: 10 },
        animation: {
          enable: true,
          speed: 2,
          sync: false,
        },
      },
      links: {
        enable: false,
        distance: 150,
        color: "#ffffff",
        opacity: 0.4,
        width: 1,
        // triangles: {
        //     enable: true,
        //     color: "#ffffff",
        //     opacity: 0.1
        // }
      },
      move: {
        enable: true,
        speed: 1,
        direction: "bottom",
        outModes: {
          default: "out", 
        },
      },
    },
  });
}

const warpControl = { speed: 0.5 };

const initAnimations = () => {
    initWarp();
    gsap.set(".sec1", { autoAlpha: 1 });
    gsap.set(".sec2", { autoAlpha: 1 });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".divPai",
            start: "top top",
            end: "+=2000",
            pin: true,
            scrub: 1,
        },
    });

    tl.to(warpControl, { speed: 80, duration: 2, onUpdate: () => { warpSpeed = warpControl.speed; }, ease: "power4.in" }, "0");

    tl.to(".sec1", { maskSize: "30vw", webkitMaskSize: "30vw", duration: 3, ease: "power2.inOut" }, "<");

    tl.to(".hi", { scale: 0.3, opacity:0, duration: 3, ease: "power2.inOut" }, "<-=.5");

    tl.to(".white", { backgroundColor: "white", duration: 2 }, "-=2");

    tl.to(".sec1", { autoAlpha: 0, duration: 1, ease: "none" }, "<+=2");

    tl.from(".hero-title", { autoAlpha: 0, duration: 1 },"<+=.6");

    tl.to("#animar-nome", { duration: 1.5, text: "Henrique Ribeiro", ease: "none", color: "#ffffff" }, "+=0.8");

    tl.to(".info-desc",{ autoAlpha: 1, duration: 1 },"<");

    tl.to(".sec2", { duration: 1, ease: "none" }, "-=.5");
};

// Rodar tudo
initAnimations();
initParticles();

window.addEventListener("load", () => {
    window.scrollTo(0, 0);
    const tm = gsap.timeline();

    tm.to("#loader", { 
        duration: 2, 
        ease: "none" 
    }).to("#loader", { 
        autoAlpha: 0, 
        duration: 0.5, 
        ease: "power2.inOut",
        onComplete: () => {
            document.getElementById("loader")?.remove();
            ScrollTrigger.refresh();
        }
    });
});