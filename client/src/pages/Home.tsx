import React, { useEffect, useRef, useState } from 'react';
import {
    ArrowUpRight,
    Code2,
    Crown,
    Globe,
    Mail,
    MapPin,
    Phone,
    Smartphone,
} from 'lucide-react';
import Mascot from '../components/Mascot';
import type { ProjectItem, ServiceItem, AboutCardItem } from '../data/interface';

const NAV_LINKS = [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#services', label: 'Services' },
    { href: '#contact', label: 'Contact' },
];

const ABOUT_CARDS: AboutCardItem[] = [
    {
        pose: 'shipping',
        tone: 'white',
        metric: '12+',
        label: 'Shipped Systems',
    },
    {
        pose: 'delivery',
        tone: 'black',
        metric: '99%',
        label: 'On-Time Delivery',
    },
    {
        pose: 'response',
        tone: 'white',
        metric: '24h',
        label: 'Response Window',
    },
    {
        pose: 'typed',
        tone: 'black',
        metric: '100%',
        label: 'Typed Foundations',
    },
];

const PROJECTS: ProjectItem[] = [
    {
        id: 'utpras',
        index: '01',
        title: 'TESDA UTPRAS CAR Portal',
        category: 'Internal Dashboard',
        year: '2026',
        description:
            'UTPRAS web portal to organize and streamline program registration and accreditation tracking across regional and provincial offices.',
        image: '/projects/utpras.png',
        tags: ['Vue', 'Node.js', 'PostgreSQL'],
    },
    {
        id: 'inplate',
        index: '02',
        title: 'InPlate Analytics',
        category: 'AI & Forecasting',
        year: '2026',
        description:
            'Commodity price tracking and inflation forecasting engine combining structured Gemini PDF extraction with statistical ARIMAX models.',
        image: '/projects/inplate.png',
        tags: ['React', 'TypeScript', 'Node.js', 'Python'],
    },
    {
        id: 'verilocal',
        index: '03',
        title: 'VeriLocal',
        category: 'Verification Platform',
        year: '2025',
        description:
            'Product authenticity and provenance verification system helping local artisans protect brand integrity on-chain.',
        image: '/projects/verilocal.png',
        tags: ['React', 'Solidity', 'Node.js', 'MySQL'],
    },
    {
        id: 'inv-system',
        index: '04',
        title: 'Inventory, Purchasing & Accounting System',
        category: 'Business Systems',
        year: '2026',
        description:
            'End-to-end purchasing, inventory tracking, and role-based accounting application designed for lean business operations.',
        image: '/projects/inv.png',
        tags: ['React', 'Typescript', 'Fastify', 'PostgreSQL'],
    },
];

const SERVICES: ServiceItem[] = [
    {
        number: '01',
        title: 'Custom Web Applications',
        description:
            'Custome web applications, dashboards, Integrated AI, Blockchain, Data Analytics Solutions and etc.',
        icon: <Code2 className="h-5 w-5 text-[#1E3A8A]" />,
    },
    {
        number: '02',
        title: 'Modern Business Websites',
        description:
            'Booking, E-commerce, Blog Websites, Personla and Professional portfolio sites.',
        icon: <Globe className="h-5 w-5 text-[#1E3A8A]" />,
    },
    {
        number: '03',
        title: 'Smart NFC & Digital Tags',
        description:
            'Tap-to-connect profiles paired with personal or professional business portfolios',
        icon: <Smartphone className="h-5 w-5 text-[#1E3A8A]" />,
    },
];

function useScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        let rafId = 0;
        const update = () => {
            const scrollTop = window.scrollY;
            const docHeight =
                document.documentElement.scrollHeight - document.documentElement.clientHeight;
            setProgress(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0);
        };

        const onScroll = () => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    return progress;
}

function Reveal({
    children,
    delay = 0,
    direction = 'up',
    className = '',
}: {
    children: React.ReactNode;
    delay?: number;
    direction?: 'up' | 'left' | 'right' | 'curtain' | 'tilt' | 'scale';
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const revealNow = () => setVisible(true);

        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight + 80 && rect.bottom >= -80) {
            revealNow();
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
                    revealNow();
                    observer.disconnect();
                }
            },
            { threshold: 0, rootMargin: '80px 0px 80px 0px' }
        );
        observer.observe(el);

        const onFallbackScroll = () => {
            const r = el.getBoundingClientRect();
            if (r.top <= window.innerHeight + 60) {
                revealNow();
                observer.disconnect();
                window.removeEventListener('scroll', onFallbackScroll);
            }
        };

        window.addEventListener('scroll', onFallbackScroll, { passive: true });
        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', onFallbackScroll);
        };
    }, []);

    if (direction === 'curtain') {
        return (
            <div
                ref={ref}
                style={{
                    transitionDelay: `${delay}ms`,
                    transitionProperty: 'clip-path, transform, opacity',
                    transitionDuration: '750ms',
                    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    clipPath: visible ? 'inset(0 0 0% 0)' : 'inset(0 0 18% 0)',
                }}
                className={`${visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-95'} ${className}`}
            >
                {children}
            </div>
        );
    }

    if (direction === 'tilt') {
        return (
            <div
                ref={ref}
                style={{
                    transitionDelay: `${delay}ms`,
                    transitionProperty: 'transform, opacity',
                    transitionDuration: '750ms',
                    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    transform: visible
                        ? 'perspective(900px) translate3d(0, 0, 0) rotateX(0deg) scale(1)'
                        : 'perspective(900px) translate3d(0, 20px, 0) rotateX(8deg) scale(0.98)',
                }}
                className={`${visible ? 'opacity-100' : 'opacity-80'} ${className}`}
            >
                {children}
            </div>
        );
    }

    const hiddenClasses =
        direction === 'left'
            ? '-translate-x-6 opacity-80'
            : direction === 'right'
                ? 'translate-x-6 opacity-80'
                : direction === 'scale'
                    ? 'translate-y-4 scale-[0.97] opacity-80'
                    : 'translate-y-5 opacity-80';

    return (
        <div
            ref={ref}
            style={{
                transitionDelay: `${delay}ms`,
                transitionProperty: 'transform, opacity',
                transitionDuration: '750ms',
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className={`transform ${visible ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : hiddenClasses
                } ${className}`}
        >
            {children}
        </div>
    );
}

export default function Home() {
    const [email, setEmail] = useState('');
    const [projectBrief, setProjectBrief] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [showAllProjects, setShowAllProjects] = useState(false);
    const [scrollY, setScrollY] = useState(0);
    const [isDesktop, setIsDesktop] = useState(false);

    const scrollProgress = useScrollProgress();
    const visibleProjects = showAllProjects ? PROJECTS : PROJECTS.slice(0, 4);

    useEffect(() => {
        const mq = window.matchMedia('(min-width: 768px)');
        const updateMatch = () => setIsDesktop(mq.matches);
        updateMatch();
        mq.addEventListener('change', updateMatch);

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) {
            return () => mq.removeEventListener('change', updateMatch);
        }

        let rafId = 0;
        const onScroll = () => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => setScrollY(window.scrollY));
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            mq.removeEventListener('change', updateMatch);
            cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubmitted(true);
        setEmail('');
        setProjectBrief('');
    };

    const heroParallaxFast = isDesktop ? Math.min(scrollY * 0.16, 100) : 0;
    const heroParallaxSlow = isDesktop ? Math.min(scrollY * 0.07, 48) : 0;
    const heroOpacity = isDesktop ? Math.max(1 - scrollY / 900, 0.45) : 1;
    const mascotDrift = isDesktop ? Math.sin(scrollY * 0.008) * 6 : 0;

    return (
        <div className="min-h-screen overflow-x-clip bg-white text-[#0A0A0A] antialiased selection:bg-[#1E3A8A] selection:text-white">
            <style>{`
                html {
                    scroll-behavior: smooth;
                }
                @keyframes floatSoft {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-6px); }
                }
                @keyframes pulseGlow {
                    0%, 100% { box-shadow: 0 0 0 0 rgba(30, 58, 138, 0.25); }
                    50% { box-shadow: 0 0 0 8px rgba(30, 58, 138, 0); }
                }
                .animate-float-soft {
                    animation: floatSoft 4.2s ease-in-out infinite;
                }
                .animate-pulse-glow {
                    animation: pulseGlow 2.8s ease-in-out infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                    html {
                        scroll-behavior: auto;
                    }
                    .animate-float-soft,
                    .animate-pulse-glow {
                        animation: none;
                    }
                }
            `}</style>

            <div
                aria-hidden="true"
                className="pointer-events-none fixed top-0 left-0 z-50 h-0.75 w-full bg-transparent"
            >
                <div
                    className="h-full origin-left bg-linear-to-r from-[#1E3A8A] via-[#3B82F6] to-[#60A5FA] transition-transform duration-75"
                    style={{ transform: `scaleX(${scrollProgress})` }}
                />
            </div>

            <section id="hero" className="scroll-mt-4 border-b border-neutral-200 bg-white">
                <div className="mx-auto flex min-h-[78svh] max-w-360 flex-col justify-between px-5 py-6 sm:min-h-[88vh] sm:px-10 sm:py-8 lg:px-14 lg:py-12">
                    <header className="hero-animate grid grid-cols-2 items-center gap-4 border-b border-neutral-200 pb-4 sm:pb-5 md:grid-cols-3">
                        <a
                            href="#hero"
                            className="group flex touch-manipulation items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] active:scale-[0.98] sm:gap-3 sm:tracking-[0.2em]"
                        >
                            <img
                                src="/logo.jpeg"
                                alt="Pine & Code Studio Logo"
                                className="h-9 w-9 shrink-0 rounded-full object-cover transition-all duration-300 md:group-hover:scale-110 md:group-hover:rotate-3 md:group-hover:ring-2 md:group-hover:ring-[#1E3A8A] sm:h-10 sm:w-10"
                            />
                            <span className="transition-colors duration-300 md:group-hover:text-[#1E3A8A]">
                                Pine &amp; Code Studio
                            </span>
                        </a>

                        <nav
                            aria-label="Primary"
                            className="hidden items-center justify-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-neutral-600 md:flex"
                        >
                            {NAV_LINKS.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="relative py-1 transition-all duration-300 hover:-translate-y-0.5 hover:text-[#1E3A8A] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#1E3A8A] after:transition-all after:duration-300 hover:after:w-full"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </nav>

                        <span className="justify-self-end text-right text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-500 sm:text-xs sm:tracking-[0.16em]">
                            Software &amp; Systems
                        </span>
                    </header>

                    <nav
                        aria-label="Mobile sections"
                        className="sticky top-0 z-30 -mx-5 mt-3 flex flex-wrap items-center justify-center gap-2 border-b border-neutral-100 bg-white/95 px-4 py-2.5 backdrop-blur-sm md:hidden"
                    >
                        {NAV_LINKS.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="touch-manipulation rounded-full px-3.5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-neutral-700 transition-colors active:scale-95 active:bg-[#1E3A8A]/10 active:text-[#1E3A8A]"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div
                        className="my-auto grid gap-8 py-10 will-change-transform sm:gap-10 sm:py-14 lg:grid-cols-12 lg:items-end"
                        style={{ opacity: heroOpacity }}
                    >
                        <div
                            className="will-change-transform lg:col-span-8"
                            style={{ transform: `translate3d(0, -${heroParallaxFast}px, 0)` }}
                        >
                            <h1 className="hero-animate hero-delay-1 text-[2.25rem] font-semibold leading-[1.06] tracking-tight text-[#0A0A0A] sm:text-6xl sm:leading-[1.02] lg:text-[5rem]">
                                Quietly engineered software for business operations.
                            </h1>
                        </div>

                        <div
                            className="hero-animate hero-delay-2 space-y-5 will-change-transform sm:space-y-6 lg:col-span-4 lg:pb-2"
                            style={{ transform: `translate3d(0, -${heroParallaxSlow}px, 0)` }}
                        >
                            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
                                Welcome to Pine &amp; Code Studio. We design and build software,
                                dashboards, custom web applications, and NFC tags for businesses.
                            </p>
                            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                                <a
                                    href="#contact"
                                    className="animate-pulse-glow group inline-flex touch-manipulation items-center justify-center gap-2 rounded-md bg-[#0A0A0A] px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 active:scale-[0.98] active:bg-[#1E3A8A] md:py-3 md:hover:-translate-y-0.5 md:hover:bg-[#1E3A8A] md:hover:shadow-[0_10px_24px_rgba(30,58,138,0.28)]"
                                >
                                    Start a Conversation
                                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 md:group-hover:-translate-y-0.5 md:group-hover:translate-x-0.5" />
                                </a>
                                <a
                                    href="#services"
                                    className="group inline-flex touch-manipulation items-center justify-center gap-2 rounded-md border border-neutral-300 px-6 py-3.5 text-sm font-medium text-[#0A0A0A] transition-all duration-300 active:scale-[0.98] active:border-[#1E3A8A] active:bg-[#1E3A8A]/5 active:text-[#1E3A8A] md:py-3 md:hover:-translate-y-0.5 md:hover:border-[#1E3A8A] md:hover:bg-[#1E3A8A]/5 md:hover:text-[#1E3A8A]"
                                >
                                    Services
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="about" className="scroll-mt-14 border-b border-neutral-200 bg-[#F7F8F8]">
                <div className="mx-auto max-w-360 px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
                    <Reveal
                        direction="curtain"
                        className="mx-auto flex max-w-2xl flex-col items-center text-center"
                    >
                        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0A0A0A] sm:mt-4 sm:text-5xl">
                            Why Choose Pine &amp; Code Studio
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                            Our mission is to drive progress and streamline operations by delivering
                            reliable software, dashboards, and digital systems.
                        </p>
                    </Reveal>

                    <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                        {ABOUT_CARDS.map((card, i) => {
                            const isWhite = card.tone === 'white';

                            return (
                                <Reveal key={card.pose} direction="tilt" delay={i * 110}>
                                    <article
                                        className={`group relative flex aspect-4/5 w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 transition-all duration-500 active:scale-[0.99] active:border-[#1E3A8A] md:hover:-translate-y-2 md:hover:border-[#1E3A8A] md:hover:shadow-[0_20px_40px_rgba(30,58,138,0.18)] ${isWhite
                                                ? 'border-neutral-200 bg-white/25 text-[#0A0A0A]'
                                                : 'border-neutral-800 bg-[#0A0A0A]/25 text-white'
                                            }`}
                                    >
                                        <div
                                            className="animate-float-soft flex flex-1 items-center justify-center px-2 pt-3 pb-2 transition-transform duration-500 md:group-hover:scale-105"
                                            style={{
                                                transform: isDesktop
                                                    ? `translate3d(0, ${i % 2 === 0 ? mascotDrift : -mascotDrift
                                                    }px, 0)`
                                                    : undefined,
                                            }}
                                        >
                                            <Mascot
                                                pose={card.pose}
                                                className="max-h-62.5 max-w-57.5"
                                            />
                                        </div>

                                        <div
                                            className={`relative z-10 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all duration-300 md:group-hover:-translate-y-0.5 ${isWhite
                                                    ? 'border-neutral-900/15 bg-white/85 text-[#0A0A0A]'
                                                    : 'border-white/15 bg-[#0A0A0A]/85 text-white'
                                                }`}
                                        >
                                            <div>
                                                <p className="text-2xl font-bold leading-none tracking-tight transition-transform duration-300 md:group-hover:translate-x-0.5">
                                                    {card.metric}
                                                </p>
                                                <p
                                                    className={`mt-1 text-xs ${isWhite ? 'text-neutral-700' : 'text-neutral-200'
                                                        }`}
                                                >
                                                    {card.label}
                                                </p>
                                            </div>
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#1E3A8A] transition-all duration-300 md:group-hover:scale-110 md:group-hover:rotate-12 md:group-hover:bg-[#1E3A8A] md:group-hover:text-white">
                                                <Crown className="h-4 w-4" />
                                            </span>
                                        </div>
                                    </article>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section id="projects" className="scroll-mt-14 border-b border-neutral-200 bg-white">
                <div className="mx-auto max-w-360 px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
                    <Reveal direction="curtain">
                        <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end sm:pb-8">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1E3A8A]">
                                    Projects
                                </p>
                                <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#0A0A0A] sm:mt-3 sm:text-4xl">
                                    Representative systems &amp; builds.
                                </h2>
                            </div>
                            <p className="max-w-md text-sm text-neutral-600">
                                Production-minded architectures spanning custom web applications, integrated, and digital identity solutions.
                            </p>
                        </div>
                    </Reveal>

                    <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                        {visibleProjects.map((project, i) => (
                            <Reveal key={project.id} direction="scale" delay={i * 100}>
                                <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white transition-all duration-500 active:scale-[0.99] active:border-[#1E3A8A] md:hover:-translate-y-1.5 md:hover:border-[#1E3A8A] md:hover:shadow-[0_16px_34px_rgba(30,58,138,0.12)]">
                                    <div className="relative aspect-video w-full overflow-hidden border-b border-neutral-200 bg-[#F7F8F8]">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="h-full w-full object-cover transition-transform duration-700 ease-out md:group-hover:scale-110"
                                        />
                                        <span className="absolute top-3 left-3 rounded bg-[#0A0A0A]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-transform duration-300 md:group-hover:translate-x-0.5">
                                            <span className="text-[#60A5FA]">{project.index}</span>{' '}
                                            / {project.year}
                                        </span>
                                    </div>

                                    <div className="flex flex-1 flex-col justify-between p-5">
                                        <div>
                                            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1E3A8A]">
                                                {project.category}
                                            </p>
                                            <h3 className="mt-1.5 text-lg font-extrabold tracking-tight text-[#0A0A0A] transition-colors duration-300 md:group-hover:text-[#1E3A8A]">
                                                {project.title}
                                            </h3>
                                            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-neutral-600">
                                                {project.description}
                                            </p>
                                        </div>

                                        <div className="mt-5 flex items-center justify-between gap-2 border-t border-neutral-100 pt-4">
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="rounded border border-neutral-200 bg-[#F7F8F8] px-2 py-0.5 text-[10px] font-medium text-neutral-700 transition-all duration-300 md:group-hover:-translate-y-0.5 md:group-hover:border-[#1E3A8A]/40"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-[#0A0A0A] transition-all duration-300 active:scale-95 active:border-[#1E3A8A] active:bg-[#1E3A8A] active:text-white md:group-hover:scale-110 md:group-hover:border-[#1E3A8A] md:group-hover:bg-[#1E3A8A] md:group-hover:text-white">
                                                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 md:group-hover:-translate-y-0.5 md:group-hover:translate-x-0.5" />
                                            </span>
                                        </div>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>

                    {PROJECTS.length > 4 && (
                        <div className="mt-10 flex justify-center">
                            <button
                                type="button"
                                onClick={() => setShowAllProjects((prev) => !prev)}
                                className="group inline-flex touch-manipulation items-center gap-2 rounded-md border border-[#0A0A0A] bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0A] transition-all duration-300 active:scale-[0.98] active:border-[#1E3A8A] active:bg-[#1E3A8A] active:text-white md:py-2.5 md:hover:-translate-y-0.5 md:hover:border-[#1E3A8A] md:hover:bg-[#1E3A8A] md:hover:text-white"
                            >
                                {showAllProjects ? 'Show Less' : 'More'}
                                <ArrowUpRight
                                    className={`h-3.5 w-3.5 transition-transform duration-300 ${showAllProjects
                                            ? 'rotate-90'
                                            : 'md:group-hover:-translate-y-0.5 md:group-hover:translate-x-0.5'
                                        }`}
                                />
                            </button>
                        </div>
                    )}
                </div>
            </section>

            <section id="services" className="scroll-mt-14 border-b border-neutral-200 bg-[#F7F8F8]">
                <div className="mx-auto max-w-360 px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
                    <Reveal direction="curtain">
                        <div className="max-w-2xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1E3A8A]">
                                Services
                            </p>
                            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#0A0A0A] sm:mt-3 sm:text-4xl">
                                Focused capabilities from architecture to launch.
                            </h2>
                        </div>
                    </Reveal>

                    <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
                        {SERVICES.map((service, i) => (
                            <Reveal key={service.number} direction="tilt" delay={i * 115}>
                                <div className="group flex h-full flex-col justify-between rounded-lg border border-neutral-200 bg-white p-6 transition-all duration-500 active:scale-[0.99] active:border-[#1E3A8A] sm:p-8 md:hover:-translate-y-2 md:hover:border-[#1E3A8A] md:hover:shadow-[0_18px_36px_rgba(30,58,138,0.11)]">
                                    <div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#1E3A8A]/10 transition-all duration-300 md:group-hover:scale-110 md:group-hover:-rotate-6 md:group-hover:bg-[#1E3A8A]/20">
                                                {service.icon}
                                            </div>
                                        </div>

                                        <h3 className="mt-5 text-xl font-bold text-[#0A0A0A] transition-colors duration-300 sm:mt-6 md:group-hover:text-[#1E3A8A]">
                                            {service.title}
                                        </h3>
                                        <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                                            {service.description}
                                        </p>
                                    </div>

                                    <a
                                        href="#contact"
                                        className="mt-7 inline-flex touch-manipulation items-center gap-1.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] transition-all duration-300 active:translate-x-1 active:text-[#1E3A8A] sm:mt-8 md:group-hover:translate-x-1 md:group-hover:text-[#1E3A8A]"
                                    >
                                        Scope service
                                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 md:group-hover:-translate-y-0.5 md:group-hover:translate-x-0.5" />
                                    </a>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section id="contact" className="scroll-mt-14 bg-[#0A0A0A] text-white">
                <div className="mx-auto max-w-360 px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
                    <div className="grid gap-10 sm:gap-14 lg:grid-cols-12 lg:items-start">
                        <Reveal direction="left" className="space-y-6 lg:col-span-5">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
                                    Contact
                                </p>
                                <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-white sm:mt-3 sm:text-4xl">
                                    WORK WITH US
                                </h2>
                                <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
                                    Share a short note on your timeline, goals, budget, or technical constraints.
                                    We respond with clear next steps.
                                </p>
                            </div>

                            <ul className="space-y-3 border-t border-white/10 pt-6 text-sm text-neutral-300 sm:space-y-4">
                                <li className="flex items-center gap-3 transition-transform duration-300 md:hover:translate-x-1.5">
                                    <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                                    <a
                                        href="mailto:pineandcodestudioph@gmail.com"
                                        className="touch-manipulation break-all py-1 transition-colors active:text-white md:hover:text-white"
                                    >
                                        pineandcodestudioph@gmail.com
                                    </a>
                                </li>
                                <li className="flex items-center gap-3 transition-transform duration-300 md:hover:translate-x-1.5">
                                    <Phone className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                                    <a
                                        href="tel:+639622635703"
                                        className="touch-manipulation py-1 transition-colors active:text-white md:hover:text-white"
                                    >
                                        +63 962 263 5703
                                    </a>
                                </li>
                                <li className="flex items-center gap-3 transition-transform duration-300 md:hover:translate-x-1.5">
                                    <MapPin className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                                    <span className="py-1">Metro Manila, Philippines</span>
                                </li>
                            </ul>
                        </Reveal>

                        <Reveal direction="right" delay={120} className="lg:col-span-7">
                            <form
                                onSubmit={handleSubmit}
                                className="space-y-5 rounded-lg border border-white/10 bg-[#121212] p-5 transition-all duration-300 focus-within:border-[#1E3A8A] focus-within:shadow-[0_0_0_1px_rgba(30,58,138,0.4)] sm:p-9"
                            >
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div className="sm:col-span-2">
                                        <label
                                            htmlFor="contact-email"
                                            className="block text-xs font-medium uppercase tracking-[0.14em] text-neutral-400"
                                        >
                                            Work Email
                                        </label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            inputMode="email"
                                            autoComplete="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="name@company.com"
                                            className="mt-2 w-full rounded-md border border-white/15 bg-[#0A0A0A] px-4 py-3 text-base text-white placeholder-neutral-500 outline-none transition-all duration-300 focus:border-[#3B82F6] sm:text-sm md:focus:-translate-y-0.5"
                                        />
                                    </div>

                                    <div className="sm:col-span-2">
                                        <label
                                            htmlFor="contact-brief"
                                            className="block text-xs font-medium uppercase tracking-[0.14em] text-neutral-400"
                                        >
                                            Project Summary
                                        </label>
                                        <textarea
                                            id="contact-brief"
                                            rows={4}
                                            value={projectBrief}
                                            onChange={(e) => setProjectBrief(e.target.value)}
                                            placeholder="What are you building, and when do you plan to launch?"
                                            className="mt-2 w-full rounded-md border border-white/15 bg-[#0A0A0A] px-4 py-3 text-base text-white placeholder-neutral-500 outline-none transition-all duration-300 focus:border-[#3B82F6] sm:text-sm md:focus:-translate-y-0.5"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col items-stretch justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                                    <button
                                        type="submit"
                                        className="group inline-flex touch-manipulation items-center justify-center gap-2 rounded-md bg-[#1E3A8A] px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 active:scale-[0.98] active:bg-[#172554] sm:py-3 md:hover:-translate-y-0.5 md:hover:bg-[#172554]"
                                    >
                                        Send Inquiry
                                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 md:group-hover:-translate-y-0.5 md:group-hover:translate-x-0.5" />
                                    </button>

                                    {submitted && (
                                        <p className="text-center text-sm text-[#60A5FA] transition-all duration-300 sm:text-left">
                                            Inquiry recorded. We will follow up shortly.
                                        </p>
                                    )}
                                </div>
                            </form>
                        </Reveal>
                    </div>

                    <footer className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-neutral-500 sm:mt-20 sm:flex-row sm:items-center">
                        <div className="group flex items-center gap-2.5 text-neutral-200">
                            <img
                                src="logo.jpeg"
                                alt="logo"
                                className="h-8 w-8 rounded-full transition-transform duration-300 md:group-hover:rotate-6 md:group-hover:scale-105"
                            />
                            <span className="font-medium">Pine &amp; Code Studio</span>
                        </div>
                        <p>© {new Date().getFullYear()} Pine &amp; Code Studio. All rights reserved.</p>
                    </footer>
                </div>
            </section>
        </div>
    );
}