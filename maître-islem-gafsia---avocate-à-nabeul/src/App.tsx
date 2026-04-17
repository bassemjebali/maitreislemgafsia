import React, { useState, useEffect } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Gavel, 
  Users, 
  Home, 
  Briefcase, 
  BookOpen, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  Facebook, 
  MessageSquare,
  CheckCircle2,
  Award,
  Scale,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { cn } from './lib/utils';
import { LAWYER_INFO, SERVICES, TESTIMONIALS } from './constants';

// --- Components ---

const SectionHeading = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-16">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "text-4xl md:text-5xl font-serif mb-4",
        light ? "text-white" : "text-brown-dark"
      )}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={cn(
          "text-lg max-w-2xl mx-auto",
          light ? "text-gold-light/80" : "text-gold font-medium"
        )}
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="h-1 w-24 bg-gold mx-auto mt-6"
    />
  </div>
);

const ServiceIcon = ({ name }: { name: string }) => {
  switch (name) {
    case 'Gavel': return <Gavel className="w-8 h-8" />;
    case 'Users': return <Users className="w-8 h-8" />;
    case 'Home': return <Home className="w-8 h-8" />;
    case 'Briefcase': return <Briefcase className="w-8 h-8" />;
    case 'BookOpen': return <BookOpen className="w-8 h-8" />;
    default: return <Scale className="w-8 h-8" />;
  }
};

// --- Main App ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#home' },
    { name: 'À Propos', href: '#about' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Témoignages', href: '#testimonials' },
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "name": LAWYER_INFO.name,
    "description": "Avocate à Nabeul spécialisée en droit pénal, divorce,droit civil, droit des affaires et litiges immobiliers.",
    "image": "https://ais-dev-ito3zk2vvumfahrshtkb43-142294418603.europe-west1.run.app/og-image.jpg",
    "telePhone": LAWYER_INFO.phone,
    "email": LAWYER_INFO.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "FP3Q+GF",
      "addressLocality": "Nabeul",
      "postalCode": "8000",
      "addressCountry": "TN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "36.4539302",
      "longitude": "10.7388591"
    },
    "url": "https://ais-dev-ito3zk2vvumfahrshtkb43-142294418603.europe-west1.run.app",
    "priceRange": "$$",
    "openingHours": "Mo-Fr 09:00-17:00",
    "areaServed": LAWYER_INFO.cities
  };

  return (
    <HelmetProvider>
      <div className="min-h-screen selection:bg-gold selection:text-white">
        <Helmet>
          <title>{LAWYER_INFO.name} | Avocate à Nabeul - Défense Juridique Stratégique</title>
          <meta name="description" content="Maître Islem Gafsia, avocate à Nabeul. Expertise en droit pénal, divorce, immobilier et affaires. Un accompagnement rigoureux et humain à Nabeul, Hammamet, Korba." />
          <meta name="keywords" content="avocat Nabeul, avocate Nabeul, avocat Hammamet, avocat Korba, avocat Grombalia, avocat Tunis, avocat droit pénal Tunisie, avocat divorce Tunisie, avocat droit des affaires Tunisie" />
          <script type="application/ld+json">
            {JSON.stringify(schemaData)}
          </script>
        </Helmet>

        {/* --- Header --- */}
        <header 
          className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
            isScrolled ? "bg-white/90 backdrop-blur-md shadow-md py-3" : "bg-transparent"
          )}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <a href="#home" className="flex flex-col">
              <span className={cn("text-2xl font-serif font-bold tracking-tight", isScrolled ? "text-brown-dark" : "text-brown-dark")}>
                {LAWYER_INFO.name}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold">Avocate à la Cour</span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-sm font-medium text-brown-dark hover:text-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={`tel:${LAWYER_INFO.phoneRaw}`}
                className="bg-gold hover:bg-brown-dark text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-gold/20"
              >
                <Phone className="w-4 h-4" />
                Appeler
              </a>
            </nav>

            {/* Mobile Toggle */}
            <button 
              className="md:hidden text-brown-dark"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </header>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 z-40 bg-cream flex flex-col items-center justify-center space-y-8"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-serif text-brown-dark hover:text-gold"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={`tel:${LAWYER_INFO.phoneRaw}`}
                className="bg-gold text-white px-8 py-4 rounded-full text-lg font-bold flex items-center gap-3"
              >
                <Phone className="w-5 h-5" />
                Appeler maintenant
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- Hero Section --- */}
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-cream">
          {/* Background Decorative Elements */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] grayscale" />
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 -skew-x-12 transform origin-top-right hidden lg:block" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
          </div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="flex items-center justify-center gap-3 mb-8">
                  <div className="h-px w-8 bg-gold" />
                  <span className="text-gold text-xs font-bold uppercase tracking-[0.3em]">
                    Cabinet d'Avocat d'Excellence
                  </span>
                  <div className="h-px w-8 bg-gold" />
                </div>
                
                <h1 className="text-5xl md:text-7xl xl:text-8xl font-serif text-brown-dark leading-[1.1] mb-10">
                  L'Excellence au Service de <br />
                  <span className="text-gold-gradient italic relative inline-block">
                    Votre Défense
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 0.8, duration: 1 }}
                      className="absolute -bottom-2 left-0 h-1 bg-gold/30"
                    />
                  </span>
                </h1>
                
                <p className="text-lg md:text-xl text-brown-dark/70 mb-12 leading-relaxed max-w-2xl mx-auto">
                  Maître Islem Gafsia vous accompagne avec rigueur et humanité dans vos procédures en <span className="text-brown-dark font-bold">Droit Pénal</span>, <span className="text-brown-dark font-bold">Divorce</span> , <span className="text-brown-dark font-bold">Droit Civil</span> et <span className="text-brown-dark font-bold">Affaires</span> à Nabeul et dans tout le Cap Bon.
                </p>

                <div className="flex justify-center mb-12">
                  <div className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-white/75 px-5 py-2 text-sm font-medium text-brown-dark/80 shadow-sm backdrop-blur-sm">
                    <MapPin className="w-4 h-4 text-gold" />
                    <span>Intervient également sur toute la Tunisie</span>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-5 justify-center">
                  <a 
                    href={`tel:${LAWYER_INFO.phoneRaw}`}
                    className="bg-gold hover:bg-brown-dark text-white px-10 py-5 rounded-full font-bold transition-all flex items-center justify-center gap-3 shadow-2xl shadow-gold/40 group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <Phone className="w-5 h-5 relative z-10 group-hover:rotate-12 transition-transform" />
                    <span className="relative z-10">Consultation Immédiate</span>
                  </a>
                  <a 
                    href="#expertise"
                    className="bg-white hover:bg-gold/5 text-brown-dark border-2 border-gold/20 px-10 py-5 rounded-full font-bold transition-all flex items-center justify-center gap-3 group"
                  >
                    Nos Domaines d'Expertise
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>

                {/* Trust Indicators */}
                <div className="mt-20 pt-10 border-t border-gold/10 flex flex-wrap justify-center items-center gap-10 md:gap-20">
                  <div className="flex flex-col items-center">
                    <span className="text-3xl font-serif text-brown-dark font-bold">5.0</span>
                    <div className="flex gap-1 mb-1">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-gold text-gold" />)}
                    </div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brown-dark/40">Avis Google</span>
                  </div>
                  <div className="h-12 w-px bg-gold/20 hidden md:block" />
                  <div className="flex flex-col items-center">
                    <span className="text-3xl font-serif text-brown-dark font-bold">100%</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brown-dark/40 mt-1">Confidentialité</span>
                  </div>
                  <div className="h-12 w-px bg-gold/20 hidden md:block" />
                  <div className="flex flex-col items-center">
                    <span className="text-3xl font-serif text-brown-dark font-bold">Nabeul</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brown-dark/40 mt-1">Siège Principal</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- About Section --- */}
        <section id="about" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://user7806.na.imgto.link/public/20260413/1000069404.avif" 
                    alt="Maître Islem Gafsia"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-gold p-8 rounded-2xl shadow-xl text-white hidden lg:block">
                  <div className="text-4xl font-serif font-bold mb-1">5.0</div>
                  <div className="flex mb-2">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-white" />)}
                  </div>
                  <div className="text-xs uppercase tracking-widest font-bold opacity-80">100+ Avis Clients</div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-gold font-bold uppercase tracking-widest text-sm mb-4 block">À Propos de Maître Gafsia</span>
                <h2 className="text-4xl md:text-5xl font-serif text-brown-dark mb-8 leading-tight">
                  Une détermination inébranlable au service de <span className="italic">votre défense</span>.
                </h2>
                <p className="text-lg text-brown-dark/70 mb-6 leading-relaxed">
                  Passionnée par le droit et dotée d'une formation solide en droit privé et droit des affaires, Maître Islem Gafsia a bâti sa réputation sur une approche qui allie rigueur stratégique et empathie humaine.
                </p>
                <p className="text-lg text-brown-dark/70 mb-10 leading-relaxed">
                  Chaque dossier est traité avec une attention personnalisée, garantissant non seulement une expertise technique de haut niveau mais aussi un soutien constant tout au long du processus juridique.
                </p>

                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 bg-gold/10 p-1 rounded-full"><CheckCircle2 className="w-4 h-4 text-gold" /></div>
                    <div>
                      <h4 className="font-bold text-brown-dark">Intégrité</h4>
                      <p className="text-sm text-brown-dark/60">Transparence totale sur vos chances de succès.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 bg-gold/10 p-1 rounded-full"><CheckCircle2 className="w-4 h-4 text-gold" /></div>
                    <div>
                      <h4 className="font-bold text-brown-dark">Excellence</h4>
                      <p className="text-sm text-brown-dark/60">Une maîtrise parfaite des textes et de la jurisprudence.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 bg-gold/10 p-1 rounded-full"><CheckCircle2 className="w-4 h-4 text-gold" /></div>
                    <div>
                      <h4 className="font-bold text-brown-dark">Innovation</h4>
                      <p className="text-sm text-brown-dark/60">Des solutions juridiques modernes et créatives.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 bg-gold/10 p-1 rounded-full"><CheckCircle2 className="w-4 h-4 text-gold" /></div>
                    <div>
                      <h4 className="font-bold text-brown-dark">Réactivité</h4>
                      <p className="text-sm text-brown-dark/60">Un suivi rigoureux et des réponses rapides.</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Flag_of_Tunisia.svg/1200px-Flag_of_Tunisia.svg.png" 
                    alt="Tunisie" 
                    className="h-8 rounded shadow-sm"
                  />
                  <div className="text-sm font-bold text-brown-dark/40 uppercase tracking-widest">
                    Inscrite à l'Ordre National des Avocats
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- Expertise Section --- */}
        <section id="expertise" className="py-24 bg-cream">
          <div className="container mx-auto px-6">
            <SectionHeading subtitle="Des domaines d'intervention ciblés pour une efficacité maximale.">
              Expertise Juridique
            </SectionHeading>

            <div className="grid md:grid-cols-3 gap-8">
              {SERVICES.map((service, idx) => (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-10 rounded-3xl group hover:bg-brown-dark transition-all duration-500"
                >
                  <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mb-8 group-hover:bg-gold group-hover:text-white transition-all duration-500">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3 className="text-2xl font-serif text-brown-dark mb-4 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-brown-dark/70 mb-8 group-hover:text-white/70 transition-colors leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-10">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2 text-sm font-medium text-brown-dark/80 group-hover:text-white/80 transition-colors">
                        <ChevronRight className="w-4 h-4 text-gold" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <a 
                    href="#contact" 
                    className="inline-flex items-center gap-2 text-gold font-bold text-sm uppercase tracking-widest group-hover:text-gold-light transition-colors"
                  >
                    En savoir plus
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Values & Experience --- */}
        <section className="py-24 bg-brown-dark text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
             <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold rounded-full blur-[120px]" />
             <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold rounded-full blur-[120px]" />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <span className="text-gold font-bold uppercase tracking-widest text-sm mb-4 block">Valeurs & Engagement</span>
                <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                  Une expertise <span className="text-gold-light italic">reconnue</span>, une plaidoirie <span className="text-gold-light italic">engagée</span>.
                </h2>
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center text-gold shrink-0">
                      <Scale className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-serif mb-2">Plaidoirie Stratégique</h4>
                      <p className="text-white/60 leading-relaxed">Capacité éprouvée à gérer des dossiers complexes devant les juridictions tunisiennes avec éloquence et précision.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center text-gold shrink-0">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-serif mb-2">Rédaction Juridique</h4>
                      <p className="text-white/60 leading-relaxed">Une rigueur absolue dans la recherche et la rédaction de conclusions, contrats et actes juridiques.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center text-gold shrink-0">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-serif mb-2">Formation Continue</h4>
                      <p className="text-white/60 leading-relaxed">Toujours à jour sur les dernières évolutions législatives pour vous offrir le conseil le plus pertinent.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
                    <div className="text-4xl font-serif text-gold mb-2">100+</div>
                    <div className="text-xs uppercase tracking-widest font-bold text-white/50">Dossiers Gagnés</div>
                  </div>
                  <div className="bg-gold p-8 rounded-3xl shadow-xl shadow-gold/20">
                    <div className="text-4xl font-serif text-white mb-2">5.0</div>
                    <div className="text-xs uppercase tracking-widest font-bold text-white/80">Note Moyenne</div>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
                    <div className="text-4xl font-serif text-gold mb-2">10+</div>
                    <div className="text-xs uppercase tracking-widest font-bold text-white/50">Ans d'Études & Pratique</div>
                  </div>
                  <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
                    <div className="text-4xl font-serif text-gold mb-2">24/7</div>
                    <div className="text-xs uppercase tracking-widest font-bold text-white/50">Urgence Pénale</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Gallery Section --- */}
        <section className="py-24 bg-cream relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/2 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <SectionHeading subtitle="Un espace moderne, serein et professionnel dédié à votre défense.">
              Au Cabinet
            </SectionHeading>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-xl mx-auto"
            >
              <div className="relative group">
                <div className="absolute -inset-2 bg-gold/20 rounded-[32px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="glass-card p-2 rounded-3xl shadow-2xl overflow-hidden relative z-10">
                  <img 
                    src="https://user7806.na.imgto.link/public/20260413/1000069405-1.avif" 
                    alt="Cabinet Maître Islem Gafsia"
                    className="w-full h-auto rounded-2xl object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 translate-y-full mt-6">
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="bg-white px-6 py-3 rounded-full shadow-lg border border-gold/10 text-center whitespace-nowrap"
                  >
                    <span className="text-gold font-bold text-sm uppercase tracking-widest">Excellence & Confidentialité</span>
                  </motion.div>
                </div>
              </div>

              <div className="mt-20 text-center max-w-2xl mx-auto">
                <p className="text-lg text-brown-dark/70 leading-relaxed">
                  Notre cabinet, situé au cœur de Nabeul, offre un environnement accueillant et confidentiel où vous serez écoutée avec attention, conseillée avec rigueur et défendue avec détermination.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- Testimonials --- */}
        <section id="testimonials" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <SectionHeading subtitle="La satisfaction de mes clients est ma plus grande réussite.">
              Témoignages Clients
            </SectionHeading>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {TESTIMONIALS.map((t, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-cream p-8 rounded-3xl border border-gold/10 flex flex-col"
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold text-gold" />)}
                  </div>
                  <p className="text-brown-dark/80 italic mb-8 flex-grow leading-relaxed">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center text-gold font-bold">
                      {t.name[0]}
                    </div>
                    <span className="font-bold text-brown-dark">{t.name}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Location Section --- */}
        <section className="py-24 bg-cream">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-gold font-bold uppercase tracking-widest text-sm mb-4 block">Présence Locale</span>
                <h2 className="text-4xl md:text-5xl font-serif text-brown-dark mb-8 leading-tight">
                  Un cabinet au cœur de <span className="italic">Nabeul</span>, au service du Cap Bon et tunis.
                </h2>
                <div className="space-y-6 mb-10">
                  <div className="flex gap-4">
                    <MapPin className="w-6 h-6 text-gold shrink-0" />
                    <div>
                      <h4 className="font-bold text-brown-dark">Adresse du Cabinet</h4>
                      <p className="text-brown-dark/70">{LAWYER_INFO.address}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Phone className="w-6 h-6 text-gold shrink-0" />
                    <div>
                      <h4 className="font-bold text-brown-dark">Téléphone</h4>
                      <p className="text-brown-dark/70">{LAWYER_INFO.phone}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Mail className="w-6 h-6 text-gold shrink-0" />
                    <div>
                      <h4 className="font-bold text-brown-dark">Email</h4>
                      <p className="text-brown-dark/70">{LAWYER_INFO.email}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {LAWYER_INFO.cities.map(city => (
                    <span key={city} className="bg-white px-4 py-2 rounded-full text-xs font-bold text-gold border border-gold/20 shadow-sm">
                      Avocat {city}
                    </span>
                  ))}
                </div>
              </div>

              <div className="h-[450px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <iframe 
                  src="https://www.google.com/maps?q=FP3Q%2BGF%20Nabeul&z=17&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>

        {/* --- CTA Section --- */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="gold-gradient p-12 md:p-20 rounded-[40px] text-center text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-brown-dark/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
                  Besoin d’une avocate de confiance ?
                </h2>
                <p className="text-xl text-white/90 mb-12 leading-relaxed">
                  Ne laissez pas vos incertitudes juridiques s'aggraver. Contactez Maître Islem Gafsia dès aujourd'hui pour une défense rigoureuse et humaine.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <a 
                    href={`tel:${LAWYER_INFO.phoneRaw}`}
                    className="bg-brown-dark hover:bg-black text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-2xl flex items-center justify-center gap-3"
                  >
                    <Phone className="w-6 h-6" />
                    Appeler maintenant
                  </a>
                  <a 
                    href="https://wa.me/21695683600"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-cream text-gold px-10 py-5 rounded-full font-bold text-lg transition-all shadow-2xl flex items-center justify-center gap-3"
                  >
                    <MessageSquare className="w-6 h-6" />
                    Message WhatsApp
                  </a>
                </div>
                <p className="mt-8 text-sm font-medium text-white/70 italic">
                  * Réponse rapide garantie sous 24h
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- Footer --- */}
        <footer className="bg-brown-dark text-white pt-20 pb-10">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
              <div className="space-y-6">
                <a href="#home" className="flex flex-col">
                  <span className="text-3xl font-serif font-bold tracking-tight text-gold-light">
                    {LAWYER_INFO.name}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-white/60 font-bold">Avocate à la Cour</span>
                </a>
                <p className="text-white/50 leading-relaxed">
                  Défense juridique stratégique et humaine au service des citoyens et des entreprises du Cap Bon.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-serif mb-6 text-gold-light">Navigation</h4>
                <ul className="space-y-4">
                  {navLinks.map(link => (
                    <li key={link.name}>
                      <a href={link.href} className="text-white/60 hover:text-gold transition-colors">{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-serif mb-6 text-gold-light">Domaines</h4>
                <ul className="space-y-4">
                  {SERVICES.map(s => (
                    <li key={s.id}>
                      <a href="#expertise" className="text-white/60 hover:text-gold transition-colors">{s.title}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-serif mb-6 text-gold-light">Zones d'Intervention</h4>
                <div className="flex flex-wrap gap-2">
                  {LAWYER_INFO.cities.map(city => (
                    <span key={city} className="text-xs bg-white/5 px-3 py-1.5 rounded-full text-white/60">
                      {city}
                    </span>
                  ))}
                </div>
                <div className="mt-8">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-gold-light mb-4">Affiliations</h4>
                  <ul className="text-xs text-white/40 space-y-2">
                    {LAWYER_INFO.affiliations.map(a => <li key={a}>{a}</li>)}
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-sm text-white/30">
                © {new Date().getFullYear()} {LAWYER_INFO.name}. Tous droits réservés.
              </p>
              <div className="flex gap-8 text-xs text-white/30">
                <a href="#" className="hover:text-gold transition-colors">Mentions Légales</a>
                <a href="#" className="hover:text-gold transition-colors">Politique de Confidentialité</a>
                <a href="#" className="hover:text-gold transition-colors">Honoraires</a>
              </div>
            </div>
          </div>
        </footer>

        {/* Mobile Sticky Call Button */}
        <div className="fixed bottom-6 right-6 z-50 md:hidden">
          <a 
            href={`tel:${LAWYER_INFO.phoneRaw}`}
            className="w-16 h-16 bg-gold text-white rounded-full shadow-2xl flex items-center justify-center animate-pulse"
          >
            <Phone className="w-8 h-8" />
          </a>
        </div>
      </div>
    </HelmetProvider>
  );
}
