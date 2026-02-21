import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Terminal, Zap, MousePointer2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// A. NAVBAR - "The Floating Island"
// ==========================================
function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const navRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            ref={navRef}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 w-[90%] max-w-4xl 
      ${scrolled ? 'bg-background/60 backdrop-blur-xl border border-primary/10 text-primary shadow-lg' : 'bg-transparent text-background border-transparent'}`}
        >
            <div className="font-sans font-bold text-xl tracking-tight flex items-center gap-2">
                <Terminal size={24} className={scrolled ? 'text-accent' : 'text-accent'} />
                Potrai
            </div>

            <div className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest">
                <a href="#features" className="hover:-translate-y-[1px] transition-transform">Features</a>
                <a href="#philosophy" className="hover:-translate-y-[1px] transition-transform">Manifesto</a>
                <a href="#protocol" className="hover:-translate-y-[1px] transition-transform">Protocollo</a>
            </div>

            <a
                href="https://www.skool.com/potrai-premium-6246"
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-magnetic px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${scrolled ? 'bg-primary text-background' : 'bg-accent text-background'}`}
            >
                <span className="relative z-10 flex items-center gap-2">
                    ENTRA <ArrowRight size={16} />
                </span>
            </a>
        </nav>
    );
}

// ==========================================
// B. HERO SECTION - "The Opening Shot"
// ==========================================
function Hero() {
    const comp = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.from(".hero-line-1", {
                y: 40,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                delay: 0.2
            })
                .from(".hero-line-2", {
                    y: 40,
                    opacity: 0,
                    duration: 1.2,
                    ease: "power3.out"
                }, "-=0.6")
                .from(".hero-cta", {
                    y: 20,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out"
                }, "-=0.6");
        }, comp);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={comp} className="relative w-full h-[100dvh] flex flex-col justify-end bg-primary overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
                    alt="Dark cyber technology"
                    className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
                />
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-24 md:pb-32 flex flex-col items-start w-[100%] lg:w-2/3">
                <div className="hero-line-1 text-background text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-bold tracking-tighter leading-[1.1] mb-2 mt-10 md:mt-0">
                    Intelligenza artificiale oltre
                </div>
                <div className="hero-line-2 text-accent text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] font-drama leading-[0.9] -ml-1 md:-ml-2 mb-8 md:mb-10">
                    l'immaginazione.
                </div>

                <div className="hero-cta flex flex-wrap items-center gap-4">
                    <a
                        href="https://www.skool.com/potrai-premium-6246"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-magnetic bg-accent text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 shadow-[0_0_30px_rgba(123,97,255,0.3)] hover:shadow-[0_0_40px_rgba(123,97,255,0.5)] transition-shadow"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            Unisciti alla Community <ArrowRight />
                        </span>
                    </a>
                    <p className="text-background/60 font-mono text-sm max-w-xs mt-4 md:mt-0 md:ml-4 border-l border-background/20 pl-4 py-1">
                        Costruzione di agenti autonomi fluidi per infrastrutture aziendali.
                    </p>
                </div>
            </div>
        </section>
    );
}

// ==========================================
// C. FEATURES - "Interactive Functional Artifacts"
// ==========================================
function ShufflerCard() {
    const [cards, setCards] = useState([
        { id: 1, title: 'Analisi Dati', desc: 'Processamento massivo in 120ms' },
        { id: 2, title: 'Automazione', desc: 'Routing task algoritmico' },
        { id: 3, title: 'Esecuzione', desc: 'Agenti self-healing attivi' }
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCards(prev => {
                const newArr = [...prev];
                newArr.unshift(newArr.pop());
                return newArr;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-64 relative w-full perspective-1000">
            {cards.map((card, i) => {
                const transformY = i * 15;
                const scale = 1 - (i * 0.05);
                const opacity = 1 - (i * 0.2);

                return (
                    <div
                        key={card.id}
                        className="absolute top-0 w-full bg-background rounded-[2rem] p-6 border border-dark/5 shadow-xl transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                        style={{
                            transform: `translateY(${transformY}px) scale(${scale})`,
                            opacity,
                            zIndex: 10 - i
                        }}
                    >
                        <div className="flex items-center gap-3 mb-4 text-accent">
                            <Zap size={20} />
                            <span className="font-mono text-xs uppercase tracking-widest font-bold">Processo System</span>
                        </div>
                        <h3 className="text-xl font-bold font-sans text-dark">{card.title}</h3>
                        <p className="font-mono text-sm text-dark/70 mt-2">{card.desc}</p>
                    </div>
                );
            })}
        </div >
    );
}

function TypewriterCard() {
    const fullText = ">> Avvio integrazione dati 24/7...\n>> Connessione API sorgenti... OK\n>> Normalizzazione payload... OK\n>> Telemetria realtime attiva.";
    const [text, setText] = useState("");
    const [cursor, setCursor] = useState(true);

    useEffect(() => {
        let i = 0;
        const typing = setInterval(() => {
            setText(fullText.slice(0, i));
            i++;
            if (i > fullText.length) {
                clearInterval(typing);
                setTimeout(() => { setText(""); i = 0; setInterval(typing, 50); }, 5000);
            }
        }, 50);

        const blink = setInterval(() => setCursor(c => !c), 500);
        return () => { clearInterval(typing); clearInterval(blink); };
    }, []);

    return (
        <div className="h-full min-h-[16rem] bg-dark rounded-[2rem] p-6 flex flex-col relative overflow-hidden group">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-background text-lg font-bold font-sans">Integrazione Dati</h3>
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                    </span>
                    <span className="text-accent text-[10px] font-mono uppercase">Live Feed</span>
                </div>
            </div>
            <div className="flex-1 bg-primary rounded-xl p-4 border border-background/10 font-mono text-sm text-accent whitespace-pre-wrap leading-relaxed shadow-inner">
                {text}<span className={`${cursor ? 'opacity-100' : 'opacity-0'} transition-opacity`}>_</span>
            </div>
        </div >
    );
}

function SchedulerCard() {
    const days = ['D', 'L', 'M', 'M', 'G', 'V', 'S'];
    const [activeDay, setActiveDay] = useState(2);
    const containerRef = useRef(null);
    const cursorRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
            days.forEach((_, i) => {
                tl.to(cursorRef.current, {
                    x: 24 + (i % 4) * 44,
                    y: 60 + Math.floor(i / 4) * 44,
                    duration: 0.8,
                    ease: "power2.inOut",
                    onComplete: () => setActiveDay(i)
                })
                    .to(cursorRef.current, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 })
                    .to({}, { duration: 0.4 });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="h-full min-h-[16rem] bg-background rounded-[2rem] p-6 border border-dark/5 shadow-xl relative overflow-hidden">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-dark text-lg font-bold font-sans">Flussi Esecutivi</h3>
            </div>

            <div className="grid grid-cols-4 gap-3">
                {days.map((d, i) => (
                    <div
                        key={i}
                        className={`h-10 rounded-xl flex items-center justify-center font-mono text-sm transition-colors duration-300
            ${activeDay === i ? 'bg-accent text-white shadow-[0_0_15px_rgba(123,97,255,0.4)]' : 'bg-dark/5 text-dark/50'}`}
                    >
                        {d}
                    </div>
                ))}
            </div>

            <div
                ref={cursorRef}
                className="absolute top-0 left-0 text-dark drop-shadow-lg z-20 pointer-events-none filter"
                style={{ transform: 'translate(-50px, -50px)' }}
            >
                <MousePointer2 size={24} fill="currentColor" />
            </div>
        </div >
    );
}

function Features() {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".feature-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
                y: 40,
                opacity: 0,
                stagger: 0.15,
                duration: 0.8,
                ease: "power3.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="features" ref={sectionRef} className="py-32 px-6 max-w-7xl mx-auto">
            <div className="mb-20">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-dark max-w-2xl leading-tight">
                    Strumenti di precisione per <span className="text-accent font-drama">l'automazione pura.</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="feature-card">
                    <div className="mb-6"><h3 className="text-2xl font-bold">Automazione Estrema</h3></div>
                    <ShufflerCard />
                </div>
                <div className="feature-card">
                    <div className="mb-6"><h3 className="text-2xl font-bold">Integrazione 24/7</h3></div>
                    <TypewriterCard />
                </div>
                <div className="feature-card">
                    <div className="mb-6"><h3 className="text-2xl font-bold">Flussi Esecutivi</h3></div>
                    <SchedulerCard />
                </div>
            </div>
        </section>
    );
}

// ==========================================
// D. PHILOSOPHY - "The Manifesto"
// ==========================================
function Philosophy() {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            gsap.to(".philosophy-bg", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                },
                y: "20%",
                ease: "none"
            });

            gsap.from(".phil-text-1", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 60%" },
                opacity: 0,
                y: 20,
                duration: 1,
                ease: "power3.out"
            });

            gsap.from(".phil-text-2", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 50%" },
                opacity: 0,
                y: 30,
                duration: 1.2,
                delay: 0.2,
                ease: "power3.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="philosophy" ref={sectionRef} className="relative w-full py-40 overflow-hidden bg-primary text-background">
            <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2000&auto=format&fit=crop"
                    alt="Dark bioluminescent fluid"
                    className="philosophy-bg w-full h-[120%] object-cover opacity-20 scale-110 -top-[10%]"
                />
                <div className="absolute inset-0 bg-primary/70"></div>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-start">
                <p className="phil-text-1 text-lg sm:text-xl md:text-3xl font-sans text-background/60 mb-6 font-medium">
                    La maggior parte delle agenzie si concentra su: <br className="hidden md:block" /> automazioni rigide.
                </p>
                <h2 className="phil-text-2 text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-sans font-bold leading-[1.1] text-background">
                    Noi ci concentriamo su <br />
                    <span className="text-accent font-drama block mt-2 md:mt-4 text-[3rem] sm:text-6xl md:text-8xl lg:text-[9rem] leading-[0.9]">agenti autonomi fluidi.</span>
                </h2>
            </div>
        </section>
    );
}

// ==========================================
// E. PROTOCOL - "Sticky Stacking Archive"
// ==========================================
function Protocol() {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            const cards = gsap.utils.toArray(".protocol-card");

            cards.forEach((card, i) => {
                if (i === cards.length - 1) return;

                ScrollTrigger.create({
                    trigger: card,
                    start: "top top",
                    endTrigger: ".protocol-container",
                    end: "bottom bottom",
                    pin: true,
                    pinSpacing: false,
                });

                gsap.to(card, {
                    scrollTrigger: {
                        trigger: cards[i + 1],
                        start: "top bottom",
                        end: "top top",
                        scrub: true,
                    },
                    scale: 0.9,
                    opacity: 0.5,
                    filter: "blur(10px)"
                });
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const steps = [
        {
            id: "01",
            title: "Analisi Strutturale",
            desc: "Mappatura profonda delle inefficienze aziendali.",
            animName: "geometric"
        },
        {
            id: "02",
            title: "Sviluppo Agenti",
            desc: "Integrazione dei modelli e addestramento procedurale.",
            animName: "scanner"
        },
        {
            id: "03",
            title: "Esecuzione Protocolli",
            desc: "Rilascio, monitoraggio e self-healing.",
            animName: "waveform"
        }
    ];

    const renderAnimation = (type) => {
        switch (type) {
            case 'geometric':
                return (
                    <div className="w-full h-full flex items-center justify-center">
                        <svg className="animate-spin-slow w-48 h-48 opacity-30 text-accent" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="10 5" />
                            <polygon points="50,15 85,80 15,80" fill="none" stroke="currentColor" strokeWidth="2" className="animate-pulse" />
                        </svg>
                    </div>
                );
            case 'scanner':
                return (
                    <div className="w-full h-full relative overflow-hidden bg-primary rounded-xl">
                        <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 opacity-20">
                            {[...Array(72)].map((_, i) => <div key={i} className="border border-background/20" />)}
                        </div>
                        <div className="absolute top-0 left-0 w-full h-1 bg-accent/80 shadow-[0_0_15px_#7B61FF] animate-[scan_3s_ease-in-out_infinite_alternate]"></div>
                    </div>
                );
            case 'waveform':
                return (
                    <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-full h-32 text-accent opacity-50" viewBox="0 0 200 50">
                            <path
                                d="M 0,25 L 40,25 L 50,5 L 60,45 L 70,25 L 200,25"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                className="animate-[draw-line_2s_ease-out_forwards_infinite_alternate]"
                                strokeDasharray="300"
                                strokeDashoffset="300"
                            />
                        </svg>
                    </div>
                );
            default: return null;
        }
    };

    return (
        <section id="protocol" ref={sectionRef} className="protocol-container relative w-full pt-32 pb-40 bg-background">
            <style dangerouslySetInnerHTML={{
                __html: `
            @keyframes spin-slow {100 % { transform: rotate(360deg); }}
            .animate-spin-slow {animation: spin-slow 20s linear infinite; }
            @keyframes scan {0 % { top: -10 %; } 100% {top: 110%; } }
            @keyframes draw-line {100 % { stroke- dashoffset: 0; } }
      `}} />
            <div className="max-w-7xl mx-auto px-6 mb-12 md:mb-20 text-center">
                <h2 className="text-3xl sm:text-4xl md:text-6xl font-sans font-bold text-dark">
                    Archivio <span className="font-drama text-accent border-b border-accent pb-1">Operativo</span>
                </h2>
            </div>

            <div className="w-full relative">
                {steps.map((step, index) => (
                    <div key={index} className="protocol-card w-full h-[100vh] flex items-center justify-center">
                        <div className="w-[90%] max-w-6xl bg-dark text-background rounded-[2rem] md:rounded-[3rem] p-6 sm:p-8 md:p-16 h-auto md:h-[70vh] min-h-[60vh] flex flex-col md:flex-row gap-6 md:gap-10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] border border-white/5 relative overflow-hidden">

                            <div className="w-full md:w-1/2 flex flex-col justify-center z-10">
                                <div className="font-mono text-accent text-sm md:text-lg mb-4 md:mb-6 tracking-widest bg-accent/10 w-fit px-3 py-1 md:px-4 md:py-1 rounded-full border border-accent/20">[STEP {step.id}]</div>
                                <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-bold mb-4 md:mb-6">{step.title}</h3>
                                <p className="text-lg sm:text-xl md:text-2xl text-background/60 font-mono leading-relaxed">{step.desc}</p>
                            </div>

                            <div className="w-full md:w-1/2 h-48 md:h-full mt-auto mb-auto flex items-center justify-center relative bg-primary/40 rounded-xl md:rounded-[2rem] z-10 border border-background/10 overflow-hidden">
                                {renderAnimation(step.animName)}
                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

// ==========================================
// F. MEMBERSHIP / GET STARTED
// ==========================================
function GetStarted() {
    return (
        <section className="py-40 px-6 max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-sans font-bold text-dark mb-6">
                Pronto per <span className="text-accent font-drama">l'impatto?</span>
            </h2>
            <p className="text-lg md:text-xl font-mono text-dark/70 mb-12 max-w-2xl mx-auto px-4">
                Accedi allo Skool premium di Potrai. Costruisci con noi agenti AI di livello aziendale e trasforma il futuro dell'esecuzione operativa.
            </p>
            <a
                href="https://www.skool.com/potrai-premium-6246"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-magnetic bg-primary text-background px-12 py-5 rounded-full font-bold text-xl inline-flex items-center gap-4 hover:shadow-[0_0_50px_rgba(10,10,20,0.4)] transition-shadow"
            >
                <span className="relative z-10 flex items-center gap-2">
                    Accedi alla Community <ArrowRight size={24} />
                </span>
            </a>
        </section>
    );
}

// ==========================================
// G. FOOTER
// ==========================================
function Footer() {
    return (
        <footer className="bg-primary text-background rounded-t-[4rem] pt-24 pb-12 px-6 mt-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 border-b border-background/10 pb-12 mb-12">
                    <div>
                        <div className="font-sans font-bold text-3xl tracking-tight flex items-center gap-3 mb-6">
                            <Terminal size={32} className="text-accent" />
                            Potrai
                        </div>
                        <p className="text-background/60 font-mono text-sm max-w-sm">
                            Ingegneria di agenti autonomi. La precisione clinica incontra l'automazione fluida.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 bg-dark/50 px-5 py-3 rounded-full border border-background/10">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="font-mono text-xs uppercase tracking-widest text-green-500 font-bold">System Operational</span>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center text-xs md:text-sm font-mono text-background/40 gap-6">
                    <p className="text-center md:text-left">&copy; {new Date().getFullYear()} Potrai AI. All rights restricted.</p>
                    <div className="flex flex-wrap justify-center gap-6">
                        <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-accent transition-colors">Termini di Servizio</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

// ==========================================
// MAIN APP CONTAINER
// ==========================================
export default function App() {
    return (
        <>
            <svg className="noise-overlay" xmlns="http://www.w3.org/2000/svg">
                <filter id="noiseFilter">
                    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                </filter>
                <rect width="100%" height="100%" filter="url(#noiseFilter)" />
            </svg>

            <main className="bg-background min-h-screen text-dark selection:bg-accent selection:text-white pb-0">
                <Navbar />
                <Hero />
                <Features />
                <Philosophy />
                <Protocol />
                <GetStarted />
                <Footer />
            </main>
        </>
    );
}
