import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Download, 
  ChevronRight, 
  Code, 
  Briefcase, 
  GraduationCap, 
  Award, 
  User, 
  CheckCircle2, 
  Menu, 
  X,
  Terminal,
  Cpu,
  Layers,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'À propos', href: '#about' },
    { name: 'Formation', href: '#education' },
    { name: 'Expériences', href: '#experience' },
    { name: 'Impact', href: '#impact' },
    { name: 'Compétences', href: '#skills' },
    { name: 'Certifications', href: '#certifications' },
  ];

  const softSkills = [
    'Leadership', 'Travail en équipe', 'Gestion du stress', 'Résolution de problèmes', 'Communication'
  ];

  const education = [
    {
      title: 'Licence en Conception et Développement d’Applications pour l’Économie Numérique',
      institution: 'Saint Jean Ingénieur du Cameroun',
      period: '2023 – 2026 (3e année)',
      details: 'Spécialisation en ingénierie logicielle et économie numérique.'
    },
    {
      title: 'Baccalauréat C',
      institution: 'Collège Sacré-Cœur de Lada II',
      period: '2022 – 2023',
      details: 'Série scientifique (Mathématiques et Physique).'
    }
  ];

  const experiences = [
    {
      title: 'Stage Académique (2e année)',
      company: 'People Finance SA',
      period: '2025',
      description: 'Développement d’une application de gestion des tickets.',
      achievement: 'Note obtenue : 17/20'
    }
  ];

  const hackathons = [
    { name: 'Taptap Send 2025', rank: '2e place', project: 'Fintech Solution', icon: <Award className="text-amber-500" /> },
    { name: 'Genuka 2025', rank: '5e place', project: 'E-commerce Platform', icon: <Award className="text-slate-400" /> },
    { name: 'Innov’Up 2026', rank: '9e place', project: 'mototaxInnovator', icon: <Award className="text-amber-700" /> },
    { name: 'SJI Innova', rank: 'En attente', project: 'Innovation Challenge', icon: <Award className="text-blue-500" /> },
  ];

  const projects = [
    {
      name: 'MboaDelivery',
      tech: 'Full Stack',
      description: 'Solution de logistique urbaine optimisée.'
    },
    {
      name: 'mototaxInnovator',
      tech: 'Django / React / MySQL',
      description: 'Gestion intelligente des mototaxis au Cameroun.'
    },
    {
      name: 'Gestionnaire d’appel',
      tech: '.NET',
      description: 'Système de gestion des appels téléphoniques.'
    },
    {
      name: 'Gestion incidents restaurant',
      tech: 'Ionic / Firebase',
      description: 'Application mobile pour le suivi des incidents.'
    },
    {
      name: 'Gestion hôpital',
      tech: 'Laravel',
      description: 'Plateforme complète de gestion hospitalière.'
    }
  ];

  const skills = {
    langages: ['Python', 'JavaScript', 'Java', 'TypeScript', 'C', 'C#'],
    frameworks: ['React', 'Node.js', 'Django', 'Angular', 'Laravel'],
    outils: ['GitHub', 'Figma', 'VSCode', 'NetBeans', 'XAMPP'],
    methodologies: ['Scrum', 'Agile']
  };

  const certifications = [
    { name: 'Microsoft Word Specialist', year: '2023' },
    { name: 'International Youth Maths Challenge (IYMC)', year: 'Attestation de participation' }
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-tighter text-blue-600"
          >
            FA<span className="text-slate-900">.</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="mailto:fopossi.paul@saintjeaningenieur.org"
              className="px-5 py-2.5 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Contactez-moi
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold text-slate-900"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="mailto:fopossi.paul@saintjeaningenieur.org"
                className="w-full py-4 bg-blue-600 text-white rounded-2xl text-center font-bold text-lg"
              >
                Contactez-moi
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Disponible pour de nouveaux projets
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Fopossi <span className="text-blue-600">Alex</span>
            </h1>
            <p className="text-xl md:text-2xl font-medium text-slate-600 mb-8 max-w-lg">
              Développeur Full Stack passionné par la création d’applications qui résolvent des problèmes concrets. Focus sur le climat, la santé et la digitalisation.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-slate-500 bg-slate-100 px-4 py-2 rounded-xl text-sm font-medium">
                <MapPin size={16} /> Yaoundé, Cameroun
              </div>
              <div className="flex items-center gap-2 text-slate-500 bg-slate-100 px-4 py-2 rounded-xl text-sm font-medium">
                <Phone size={16} /> 698873891
              </div>
            </div>
            <div className="flex gap-6 mt-10">
              <a href="https://github.com/fopossialex8-alt/" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-all shadow-xl">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/alex-fopossi-5165333a0/" target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                <Linkedin size={24} />
              </a>
              <a href="mailto:fopossi.paul@saintjeaningenieur.org" className="p-3 bg-white border border-slate-200 text-slate-900 rounded-2xl hover:bg-slate-50 transition-all shadow-sm">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] bg-gradient-to-br from-blue-100 to-indigo-100 relative overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/alex/800/800" 
                alt="Fopossi Alex" 
                className="w-full h-full object-cover mix-blend-overlay opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
              
              {/* Floating elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-10 right-10 p-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                  <Code size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expertise</p>
                  <p className="text-sm font-bold text-slate-900">Full Stack</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute bottom-10 left-10 p-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Statut</p>
                  <p className="text-sm font-bold text-slate-900">Projets Réussis</p>
                </div>
              </motion.div>
            </div>
            
            {/* Background decorative circles */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-indigo-400/10 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="section-padding">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-8 flex items-center gap-4">
              <User className="text-blue-600" /> À propos de moi
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Je suis un développeur full stack passionné par la création d’applications qui résolvent des problèmes concrets et augmentent l’efficacité des entreprises. Mon travail se concentre particulièrement sur les enjeux du <strong>climat</strong>, de la <strong>santé</strong> et de la <strong>digitalisation</strong> au Cameroun.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {softSkills.map((skill) => (
                <div key={skill} className="flex items-center gap-2 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                  <CheckCircle2 className="text-emerald-500 w-5 h-5 shrink-0" />
                  <span className="text-sm font-semibold text-slate-700">{skill}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-emerald-600 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-blue-200 flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-4">Ma Vision</h3>
            <p className="opacity-90 leading-relaxed">
              "Je conçois des applications pour résoudre des problèmes concrets, améliorer la résilience climatique et la santé au Cameroun."
            </p>
            <div className="mt-8 pt-8 border-t border-white/20">
              <p className="text-sm font-medium opacity-70 mb-1">Localisation</p>
              <p className="font-bold">Yaoundé, Cameroun</p>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="bg-slate-100/50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-12 flex items-center gap-4">
            <GraduationCap className="text-blue-600" /> Formation
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                    <GraduationCap size={24} />
                  </div>
                  <span className="text-xs font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-widest">
                    {edu.period}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{edu.title}</h3>
                <p className="text-blue-600 font-semibold mb-4">{edu.institution}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{edu.details}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Hackathons */}
      <section id="experience" className="section-padding">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Work Experience */}
          <div>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-12 flex items-center gap-4">
              <Briefcase className="text-blue-600" /> Expériences
            </h2>
            <div className="space-y-8 relative before:absolute before:left-[1.65rem] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative pl-16">
                  <div className="absolute left-0 top-0 w-14 h-14 bg-white border-4 border-slate-50 rounded-2xl flex items-center justify-center shadow-md z-10">
                    <Briefcase className="text-blue-600 w-6 h-6" />
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-slate-900">{exp.title}</h3>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{exp.period}</span>
                    </div>
                    <p className="text-blue-600 font-bold text-sm mb-3">{exp.company}</p>
                    <p className="text-slate-600 text-sm mb-4">{exp.description}</p>
                    {exp.achievement && (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-xl text-xs font-bold">
                        <CheckCircle2 size={14} /> {exp.achievement}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hackathons */}
          <div>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-12 flex items-center gap-4">
              <Award className="text-blue-600" /> Hackathons
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {hackathons.map((hack, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  className="p-6 bg-slate-900 rounded-[2rem] text-white shadow-xl relative overflow-hidden group"
                >
                  <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
                    {React.cloneElement(hack.icon as React.ReactElement, { size: 80 })}
                  </div>
                  <div className="mb-4">{hack.icon}</div>
                  <h3 className="font-bold text-lg mb-1">{hack.name}</h3>
                  <p className="text-sm font-black text-blue-400 uppercase tracking-widest">{hack.rank}</p>
                </motion.div>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="mt-12">
              <h3 className="text-xl font-black text-slate-900 mb-6 px-2 uppercase tracking-widest text-[10px]">Projets Scolaires</h3>
              <div className="grid gap-4">
                {projects.map((project, idx) => (
                  <div key={idx} className="group p-5 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-blue-200 transition-all flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{project.name}</h4>
                      <p className="text-xs text-slate-500 mt-1">{project.description}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase tracking-widest">
                        {project.tech}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hackathon Skills & Impact Section */}
      <section id="impact" className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-black tracking-tight text-slate-900 mb-6">Hackathon Skills & Impact</h2>
            <p className="text-lg text-slate-600">
              Comment mes compétences technologiques répondent aux défis majeurs du Cameroun.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100"
            >
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-8">
                <Globe size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Résilience Climatique</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Utilisation de l'IA et de la data pour optimiser les transports urbains (mototaxInnovator), réduisant ainsi l'empreinte carbone et améliorant la fluidité du trafic dans nos métropoles.
              </p>
              <div className="flex items-center gap-3 text-emerald-600 font-bold text-sm">
                <CheckCircle2 size={18} /> Impact : -15% émissions estimées
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8">
                <Briefcase size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Santé & Digitalisation</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Digitalisation des processus hospitaliers et gestion d'incidents pour garantir une prise en charge plus rapide et efficace des patients, sauvant des vies grâce à la technologie.
              </p>
              <div className="flex items-center gap-3 text-blue-600 font-bold text-sm">
                <CheckCircle2 size={18} /> Impact : +40% efficacité opérationnelle
              </div>
            </motion.div>
          </div>

          {/* Interactive Project Dashboard */}
          <div className="mt-16 bg-slate-900 rounded-[3.5rem] p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-black uppercase tracking-[0.2em] text-blue-400 mb-10">Hackathon Dashboard</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {hackathons.map((hack, idx) => (
                  <div key={idx} className="group cursor-pointer">
                    <div className="p-6 bg-white/5 border border-white/10 rounded-3xl group-hover:bg-white/10 transition-all">
                      <div className="mb-4">{hack.icon}</div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{hack.rank}</p>
                      <h4 className="font-bold text-sm mb-2">{hack.name}</h4>
                      <div className="h-1 w-0 group-hover:w-full bg-blue-500 transition-all duration-500"></div>
                      <p className="text-[10px] text-slate-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">{hack.project}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-slate-900 py-24 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 border border-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 border border-white rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-black tracking-tight mb-6">Compétences Techniques</h2>
            <p className="text-slate-400">Un arsenal technologique complet pour bâtir des applications robustes et scalables.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <SkillCard 
              title="Langages" 
              items={skills.langages} 
              icon={<Terminal className="text-blue-400" />} 
            />
            <SkillCard 
              title="Frameworks" 
              items={skills.frameworks} 
              icon={<Cpu className="text-indigo-400" />} 
            />
            <SkillCard 
              title="Outils" 
              items={skills.outils} 
              icon={<Layers className="text-emerald-400" />} 
            />
            <SkillCard 
              title="Méthodologies" 
              items={skills.methodologies} 
              icon={<Globe className="text-amber-400" />} 
            />
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="section-padding">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-12 text-center flex items-center justify-center gap-4">
            <Award className="text-blue-600" /> Certifications & Distinctions
          </h2>
          <div className="space-y-6">
            {certifications.map((cert, idx) => (
              <div key={idx} className="flex items-center gap-6 p-8 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-md transition-all">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                  <Award size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{cert.name}</h3>
                  <p className="text-slate-500 font-medium mt-1">{cert.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <div className="text-3xl font-black tracking-tighter text-blue-600 mb-6">
                FA<span className="text-slate-900">.</span>
              </div>
              <p className="text-slate-500 max-w-sm mb-8">
                Développeur Full Stack passionné par l'innovation et la création de valeur à travers le code.
              </p>
              <div className="flex gap-4">
                <SocialLink href="https://github.com/fopossialex8-alt/" icon={<Github size={20} />} />
                <SocialLink href="https://www.linkedin.com/in/alex-fopossi-5165333a0/" icon={<Linkedin size={20} />} />
                <SocialLink href="mailto:fopossi.paul@saintjeaningenieur.org" icon={<Mail size={20} />} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-black text-[10px] uppercase tracking-widest text-slate-400 mb-6">Navigation</h4>
                <ul className="space-y-4">
                  {navLinks.map(link => (
                    <li key={link.name}>
                      <a href={link.href} className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-black text-[10px] uppercase tracking-widest text-slate-400 mb-6">Contact</h4>
                <ul className="space-y-4 text-sm font-bold text-slate-600">
                  <li>Yaoundé, Cameroun</li>
                  <li>698873891</li>
                  <li className="break-all">fopossi.paul@saintjeaningenieur.org</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-slate-400 font-medium text-center md:text-left">
              Je conçois des applications pour résoudre des problèmes concrets, améliorer la résilience climatique et la santé au Cameroun.
            </p>
            <p className="text-sm text-slate-400 font-medium flex items-center gap-2">
              Fait avec <span className="text-emerald-500">❤️</span> à Yaoundé
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const SkillCard = ({ title, items, icon }: { title: string, items: string[], icon: React.ReactNode }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-[2.5rem] hover:bg-white/10 transition-all"
  >
    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-6">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="px-3 py-1 bg-white/5 rounded-lg text-xs font-bold text-slate-300 border border-white/5">
          {item}
        </span>
      ))}
    </div>
  </motion.div>
);

const SocialLink = ({ href, icon }: { href: string, icon: React.ReactNode }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="w-12 h-12 bg-slate-50 text-slate-600 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm"
  >
    {icon}
  </a>
);

export default App;
