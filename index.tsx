import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

const AnimatedBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        let particles = [];
        const particleCount = 100;
        const connectRadius = 150;

        let mouse = {
            x: null,
            y: null,
            radius: 200
        };

        class Particle {
            x: number;
            y: number;
            vx: number;
            vy: number;
            radius: number;
            opacity: number;

            constructor(canvasWidth, canvasHeight) {
                this.x = Math.random() * canvasWidth;
                this.y = Math.random() * canvasHeight;
                this.vx = (Math.random() - 0.5) * 0.3; // Slower drift for a more ethereal feel
                this.vy = (Math.random() - 0.5) * 0.3;
                this.radius = Math.random() * 1.5 + 1;
                this.opacity = Math.random() * 0.5 + 0.3; // Start with a random opacity for twinkling
            }

            update(canvasWidth, canvasHeight) {
                // Twinkle effect by randomly changing opacity
                this.opacity += (Math.random() - 0.5) * 0.15;
                if (this.opacity < 0.2) this.opacity = 0.2;
                if (this.opacity > 1.0) this.opacity = 1.0;

                this.x += this.vx;
                this.y += this.vy;

                // Bounce particles off the screen edges
                if (this.x < 0 || this.x > canvasWidth) this.vx *= -1;
                if (this.y < 0 || this.y > canvasHeight) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                // White color with dynamic opacity for the sparkle
                ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
                // A cool, bluish-white glow for a diamond shine
                ctx.shadowColor = 'rgba(200, 220, 255, 1)';
                // Random shadow blur to make it shimmer
                ctx.shadowBlur = Math.random() * 12 + 4;
                ctx.fill();
                ctx.shadowBlur = 0; // Reset shadow blur before drawing lines
            }
        }

        const handleMouseMove = (event) => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
        };

        const handleMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
        };

        const init = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle(canvas.width, canvas.height));
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < particles.length; i++) {
                particles[i].update(canvas.width, canvas.height);
                particles[i].draw();

                // Check for connections with the mouse cursor
                if (mouse.x !== null && mouse.y !== null) {
                    const dx = particles[i].x - mouse.x;
                    const dy = particles[i].y - mouse.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        const opacity = 1 - (distance / mouse.radius);
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.2})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }

                // Check for connections with other particles
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < connectRadius) {
                        const opacity = 1 - (distance / connectRadius);
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        // Silvery-white lines to match the diamond theme
                        ctx.strokeStyle = `rgba(220, 230, 255, ${opacity * 0.4})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(animate);
        };
        
        init();
        animate();

        window.addEventListener('resize', init);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', init);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
        };

    }, []);

    return <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, zIndex: 0, background: '#0a192f' }} />;
};


const App = () => {
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [isHeaderScrolled, setHeaderScrolled] = useState(false);
    
    const sections = {
        about: useRef(null),
        services: useRef(null),
        leadership: useRef(null),
        contact: useRef(null),
    };

    const scrollToSection = (sectionRef) => {
        sectionRef.current.scrollIntoView({ behavior: 'smooth' });
        setMenuOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setHeaderScrolled(true);
            } else {
                setHeaderScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const services = [
        {
            title: "Corporate Governance",
            description: "Expert advisory on corporate governance, regulatory compliance, and boardroom strategy to ensure businesses operate within legal frameworks."
        },
        {
            title: "Dispute Resolution",
            description: "Comprehensive support in commercial litigation, arbitration, and ADR to resolve complex business challenges, including debt recovery."
        },
        {
            title: "Commercial Transactions",
            description: "Specializing in procurement of licenses, M&A, corporate restructuring, and capital raise services to facilitate strategic advantage."
        },
        {
            title: "Intellectual Property",
            description: "Protecting clients' intellectual properties and providing advisory services that help them achieve their set objectives."
        },
        {
            title: "Emerging Tech & AI Advisory",
            description: "Specialized regulatory guidance, data privacy counsel, and IP protection strategies for clients in AI, Robotics, and Automation, ensuring compliance and safeguarding innovation."
        },
        {
            title: "Blockchain & Digital Assets",
            description: "Expert legal support for blockchain and DeFi projects, including tokenization, digital asset regulation, and end-to-end transactional counsel for navigating decentralized finance."
        }
    ];

    const leadership = [
        {
            name: "Abayomi Adebayo, LLB, BL, MBA",
            title: "Managing Partner",
            bio: "An acclaimed legal expert and strategist with specialized expertise spanning litigation, debt recovery, insolvency, regulatory compliance, and corporate governance. He leverages years of experience supporting leading corporations in highly regulated industries."
        },
        {
            name: "Tolulope Adebayo, LLB, BL, LLM",
            title: "Adviser",
            bio: "An insolvency practitioner, arbitrator, and an astute litigator. Tolulope is a brilliant litigator with strings of notable favorable judgements to her credit, involved in several high-profile alternative disputes resolution sessions and arbitral proceedings."
        }
    ];

    return (
        <>
            <style>{`
                :root {
                    --color-navy: #0a192f;
                    --color-gold: #d4af37;
                    --color-white: #ffffff;
                    --color-light-gray: #f4f4f4;
                    --color-dark-gray: #333;
                    --font-heading: 'Playfair Display', serif;
                    --font-body: 'Lato', sans-serif;
                }
                body {
                    margin: 0;
                    font-family: var(--font-body);
                    background-color: var(--color-white);
                    color: var(--color-dark-gray);
                    -webkit-font-smoothing: antialiased;
                    -moz-osx-font-smoothing: grayscale;
                }
                * {
                    box-sizing: border-box;
                }
                .container {
                    width: 100%;
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 2rem;
                }
                section {
                    padding: 6rem 0;
                    overflow: hidden;
                }
                h1, h2, h3 {
                    font-family: var(--font-heading);
                    color: var(--color-navy);
                    margin-top: 0;
                }
                .section-title {
                    font-size: 3rem;
                    text-align: center;
                    margin-bottom: 3rem;
                    position: relative;
                }
                .section-title::after {
                    content: '';
                    display: block;
                    width: 80px;
                    height: 3px;
                    background-color: var(--color-gold);
                    margin: 1rem auto 0;
                }
                .gold-lp {
                    color: var(--color-gold);
                }
                
                /* Header */
                .header {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    padding: 1rem 2rem;
                    z-index: 1000;
                    transition: background-color 0.3s ease-in-out, padding 0.3s ease-in-out;
                }
                .header.scrolled {
                    background-color: rgba(10, 25, 47, 0.95);
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                    padding: 0.5rem 2rem;
                }
                .header-content {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    max-width: 1400px;
                    margin: 0 auto;
                }
                .logo { display: flex; align-items: center; text-decoration: none; }
                .logo-text {
                    font-family: var(--font-heading);
                    color: var(--color-white);
                    font-size: 1.5rem;
                    transition: font-size 0.3s;
                }
                 .scrolled .logo-text { font-size: 1.2rem; }

                .nav-links { display: flex; gap: 2rem; }
                .nav-link {
                    color: var(--color-white);
                    text-decoration: none;
                    font-weight: 700;
                    position: relative;
                    padding-bottom: 5px;
                    transition: color 0.3s;
                }
                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background-color: var(--color-gold);
                    transition: width 0.3s ease;
                }
                .nav-link:hover { color: var(--color-gold); }
                .nav-link:hover::after { width: 100%; }

                /* Hero Section */
                .hero {
                    height: 100vh;
                    background-color: var(--color-navy);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    color: var(--color-white);
                    padding: 0 2rem;
                    position: relative;
                    overflow: hidden;
                }
                .hero-content {
                    max-width: 800px;
                    position: relative;
                    z-index: 1;
                }
                .hero h1 {
                    font-size: 4.5rem;
                    margin-bottom: 1rem;
                    line-height: 1.1;
                    color: var(--color-white);
                }
                .hero p {
                    font-size: 1.5rem;
                    font-weight: 300;
                    margin-bottom: 2.5rem;
                }
                .cta-button {
                    background-color: var(--color-gold);
                    color: var(--color-navy);
                    padding: 1rem 2.5rem;
                    border: none;
                    border-radius: 5px;
                    font-size: 1rem;
                    font-weight: 700;
                    text-decoration: none;
                    cursor: pointer;
                    transition: background-color 0.3s, transform 0.3s;
                }
                .cta-button:hover {
                    background-color: #c8a02a;
                    transform: translateY(-3px);
                }

                /* About Section */
                #about { background-color: var(--color-light-gray); }
                .about-content {
                    display: grid;
                    grid-template-columns: 1fr 1.2fr;
                    gap: 4rem;
                    align-items: center;
                }
                .about-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: 5px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                }
                .about-text h2 { font-size: 2.5rem; margin-bottom: 1.5rem; }
                .about-text p { line-height: 1.8; margin-bottom: 1rem; }
                .vision-mission { margin-top: 2rem; }
                .vision-mission h3 { font-size: 1.5rem; color: var(--color-gold); }

                /* Services Section */
                .services-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 2rem;
                }
                .service-card {
                    background: var(--color-white);
                    padding: 2.5rem 2rem;
                    border-radius: 5px;
                    box-shadow: 0 5px 20px rgba(0,0,0,0.05);
                    text-align: center;
                    transition: transform 0.3s, box-shadow 0.3s;
                }
                .service-card:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 15px 30px rgba(0,0,0,0.1);
                }
                .service-card h3 { font-size: 1.5rem; margin-bottom: 1rem; }
                .service-card p { line-height: 1.6; }

                /* Leadership Section */
                #leadership { background-color: var(--color-light-gray); }
                .leadership-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 3rem;
                }
                .leadership-card {
                    background: var(--color-white);
                    padding: 2rem;
                    border-left: 5px solid var(--color-gold);
                }
                .leadership-card h3 { font-size: 1.7rem; }
                .leadership-card h4 {
                    font-family: var(--font-body);
                    color: var(--color-gold);
                    font-weight: 700;
                    margin: 0.5rem 0 1rem;
                }
                .leadership-card p { line-height: 1.7; }
                
                /* Footer */
                .footer {
                    background-color: var(--color-navy);
                    color: var(--color-white);
                    padding: 5rem 0;
                    text-align: center;
                }
                .footer a { color: var(--color-gold); text-decoration: none; }
                .footer h2 { color: var(--color-white); font-size: 2rem; margin-bottom: 1rem; }
                .footer p { font-size: 1.1rem; margin: 0.5rem 0; }
                .copyright { margin-top: 3rem; opacity: 0.7; }

                /* Mobile Styles */
                .menu-toggle { display: none; }
                @media (max-width: 768px) {
                    .nav-links {
                        display: none;
                        position: absolute;
                        top: 100%;
                        left: 0;
                        width: 100%;
                        background-color: var(--color-navy);
                        flex-direction: column;
                        padding: 1rem 0;
                    }
                    .nav-links.open { display: flex; }
                    .nav-link { padding: 1rem 2rem; width: 100%; text-align: center; }
                    .menu-toggle {
                        display: block;
                        background: none;
                        border: none;
                        color: white;
                        font-size: 2rem;
                        cursor: pointer;
                    }

                    .hero h1 { font-size: 3rem; }
                    .hero p { font-size: 1.2rem; }
                    section { padding: 4rem 0; }
                    .section-title { font-size: 2.5rem; }

                    .about-content { grid-template-columns: 1fr; }
                    .about-image { display: none; } /* Hide for simplicity on mobile */
                    
                    .leadership-grid { grid-template-columns: 1fr; }
                }
            `}</style>
            
            <header className={`header ${isHeaderScrolled ? 'scrolled' : ''}`}>
                <div className="header-content">
                    <a href="#" className="logo">
                        <span className="logo-text">Mavericks & Mages <span className="gold-lp">LP</span></span>
                    </a>
                    <nav>
                        <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                            <a href="#about" onClick={(e) => {e.preventDefault(); scrollToSection(sections.about)}} className="nav-link">About Us</a>
                            <a href="#services" onClick={(e) => {e.preventDefault(); scrollToSection(sections.services)}} className="nav-link">Services</a>
                            <a href="#leadership" onClick={(e) => {e.preventDefault(); scrollToSection(sections.leadership)}} className="nav-link">Leadership</a>
                            <a href="#contact" onClick={(e) => {e.preventDefault(); scrollToSection(sections.contact)}} className="nav-link">Contact</a>
                        </div>
                    </nav>
                     <button className="menu-toggle" onClick={() => setMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
                        &#9776;
                    </button>
                </div>
            </header>

            <main>
                <section className="hero">
                    <AnimatedBackground />
                    <div className="hero-content">
                        <h1>Mavericks & Mages <span className="gold-lp">LP</span></h1>
                        <p>Your trusted partner for innovative legal solutions</p>
                        <a href="#services" onClick={(e) => {e.preventDefault(); scrollToSection(sections.services)}} className="cta-button">Explore Our Expertise</a>
                    </div>
                </section>

                <section id="about" ref={sections.about}>
                    <div className="container">
                        <div className="about-content">
                             <img src="https://images.unsplash.com/photo-1554147090-e1221a04a025?q=80&w=2070&auto=format&fit=crop" alt="Abstract blue background" className="about-image" />
                            <div className="about-text">
                                <h2>About Us</h2>
                                <p>Mavericks & Mages LP is a distinguished law firm of barristers, solicitors, and arbitrators, recognized for delivering innovative, tech-driven legal solutions across a wide array of practice areas. Headquartered in the heart of Lagos, Nigeria, our firm is committed to providing exceptional legal services that empower businesses to navigate the complexities of a dynamic global environment.</p>
                                <div className="vision-mission">
                                    <h3>Our Vision</h3>
                                    <p>To be the leading provider of innovative and tech-driven legal solutions in corporate commercial practice, corporate governance, and dispute resolution.</p>
                                    <h3>Our Mission</h3>
                                    <p>To deliver expert legal services through a seamless blend of modern technology and legal acumen, protecting our clients' interests and driving sustainable business success.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="services" ref={sections.services}>
                    <div className="container">
                        <h2 className="section-title">Our Services</h2>
                        <div className="services-grid">
                            {services.map(service => (
                                <div className="service-card" key={service.title}>
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                
                <section id="leadership" ref={sections.leadership}>
                    <div className="container">
                        <h2 className="section-title">Leadership</h2>
                        <div className="leadership-grid">
                            {leadership.map(leader => (
                                <div className="leadership-card" key={leader.name}>
                                    <h3>{leader.name}</h3>
                                    <h4>{leader.title}</h4>
                                    <p>{leader.bio}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <footer className="footer" id="contact" ref={sections.contact}>
                <div className="container">
                    <h2>Mavericks & Mages <span className="gold-lp">LP</span></h2>
                    <p>Innovative. Client-Centric. Dynamic.</p>
                    <p>
                        <a href="mailto:info@mavericksandmages.com.ng">info@mavericksandmages.com.ng</a>
                    </p>
                    <p>
                        <a href="tel:+2348036158520">+234 803 615 8520</a>
                    </p>
                     <p className="copyright">&copy; {new Date().getFullYear()} Mavericks & Mages <span className="gold-lp">LP</span>. All Rights Reserved.</p>
                </div>
            </footer>
        </>
    );
};

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);