import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Zap, 
  FileCheck, 
  Settings, 
  Phone, 
  Instagram, 
  Facebook, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight,
  MapPin,
  Mail,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { AIAssistant } from './components/AIAssistant';
import { Intro } from './components/Intro';
import Gallery from './components/Gallery';

// --- Types ---
interface Testimonial {
  id: number;
  name: string;
  message: string;
  time: string;
  avatar?: string;
  isOnline?: boolean;
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Serviços', href: '#services' },
    { name: 'Sobre', href: '#about' },
    { name: 'Depoimentos', href: '#testimonials' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-dark/80 backdrop-blur-md border-b border-white/10 py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group cursor-pointer"
            >
              <span className="text-xl md:text-2xl font-black tracking-tighter text-white flex items-center gap-1.5 pt-1">
                <span className="bg-brand-primary text-brand-dark px-2 py-0.5 rounded-sm shadow-[0_0_20px_rgba(255,215,0,0.5)] transform -skew-x-12">TSL</span>
                <span className="group-hover:text-brand-primary transition-colors duration-300 uppercase">Soluções</span>
              </span>
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary group-hover:w-full transition-all duration-300 shadow-[0_0_10px_rgba(255,215,0,0.8)]"></div>
            </motion.div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`text-sm font-medium hover:text-brand-primary transition-colors tracking-widest uppercase ${scrolled ? 'text-gray-300' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.me/5511962624894" 
              target="_blank" 
              rel="noreferrer"
              className="bg-brand-primary text-white px-5 py-2 rounded-sm font-bold text-xs uppercase tracking-wider hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_20px_rgba(255,215,0,0.2)]"
            >
              <MessageCircle size={16} />
              Orçamento Grátis
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-brand-primary focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-dark border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-gray-300 hover:text-brand-primary hover:bg-white/5 rounded-md"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/5511962624894"
                target="_blank"
                rel="noreferrer"
                className="mt-4 w-full bg-brand-primary text-white px-5 py-3 rounded-lg font-bold text-center flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                Falar com Consultor
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-dark immersive-bg">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2.5 rounded-2xl mb-8 backdrop-blur-md w-fit group hover:border-brand-primary/40 transition-colors shadow-xl"
            >
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400 drop-shadow-[0_0_8px_rgba(255,215,0,0.4)]" />
                ))}
              </div>
              <div className="h-4 w-px bg-white/20"></div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-white">4.9 / 5.0</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Empresa Verificada no Google</span>
                <div className="bg-blue-500 rounded-full p-0.5">
                  <CheckCircle2 size={10} className="text-white fill-blue-500" />
                </div>
              </div>
            </motion.div>
            
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1 rounded-full mb-6">
              <span className="w-2 h-2 bg-brand-primary rounded-full"></span>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Especialista em SPDA & Engenharia</span>
            </div>
            <h1 className="text-4xl md:text-7xl font-black text-white leading-[1.1] mb-6">
              Proteção contra <span className="text-brand-primary">descargas</span> atmosféricas
            </h1>
            <p className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed">
              Garantimos a segurança de condomínios e indústrias com as soluções mais avançadas em para-raios e adequação técnica conforme as normas NBR 5419.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-sm font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,215,0,0.3)]"
              >
                Solicitar Vistoria Grátis
                <ChevronRight size={18} />
              </a>
              <a 
                href="#services" 
                className="inline-flex items-center justify-center bg-white/5 backdrop-blur-md text-white border border-white/10 px-8 py-4 rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all"
              >
                Ver Nossos Serviços
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden md:flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-brand-primary/20 blur-[120px] rounded-full"></div>
              <img 
                src="https://i.postimg.cc/bN9RdkZG/Chat-GPT-Image-12-05-2026-18-33-46.png" 
                alt="TSL Logo Big" 
                className="relative z-10 w-full max-w-sm drop-shadow-[0_0_50px_rgba(255,215,0,0.2)] animate-bounce-slow mix-blend-screen"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Zap className="text-brand-primary" size={32} />,
      title: "Instalação de SPDA",
      description: "Projeto e instalação completa de Sistemas de Proteção contra Descargas Atmosféricas seguindo a NBR 5419:2015."
    },
    {
      icon: <FileCheck className="text-brand-primary" size={32} />,
      title: "Laudo Técnico de Para-raios",
      description: "Emissão de laudos periciais e vistorias detalhadas para seguro, bombeiros (AVCB) e prefeitura."
    },
    {
      icon: <Settings className="text-brand-accent" size={32} />,
      title: "Manutenção Preventiva",
      description: "Vistorias periódicas para garantir que seu sistema esteja sempre operacional e seguro contra intempéries."
    },
    {
      icon: <CheckCircle2 className="text-green-500" size={32} />,
      title: "Medição de Aterramento",
      description: "Verificação da resistência ôhmica e de continuidade dos condutores com equipamentos calibrados."
    },
    {
      icon: <AlertTriangle className="text-yellow-500" size={32} />,
      title: "Adequação de Condomínios",
      description: "Modernização de sistemas antigos para atender às novas normas de segurança vigentes."
    },
    {
      icon: <Clock className="text-slate-500" size={32} />,
      title: "Pronto Atendimento",
      description: "Equipes capacitadas para resolver problemas urgentes com rapidez e eficiência técnica."
    }
  ];

  return (
    <section id="services" className="py-24 bg-brand-dark/50 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-primary font-bold text-xs uppercase tracking-[.3em] mb-4">Especialidades</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white">Soluções de Engenharia</h3>
          <div className="w-16 h-1 bg-brand-primary mx-auto mt-8 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-brand-primary/40 transition-all group"
            >
              <div className="mb-6 text-brand-primary">
                {service.icon}
              </div>
              <h4 className="text-lg font-bold mb-3 text-white group-hover:text-brand-primary transition-colors uppercase tracking-wider">{service.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface WhatsappMockupProps {
  testimonial: Testimonial;
}

const WhatsappMockup: React.FC<WhatsappMockupProps> = ({ testimonial }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="max-w-[320px] mx-auto flex flex-col gap-4"
    >
      <div className="flex items-center gap-2 px-2">
        <div className="w-8 h-8 rounded-full bg-brand-primary/20 flex items-center justify-center text-[10px] font-bold text-brand-primary border border-brand-primary/20">
          {testimonial.name.split(' ').map(n => n[0]).join('')}
        </div>
        <span className="text-[11px] font-medium text-gray-400 capitalize">{testimonial.name}</span>
      </div>

      <div className="bg-brand-wa-bg p-4 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl shadow-xl border-l-4 border-emerald-500 relative">
        <p className="text-sm text-gray-200 leading-relaxed">
          {testimonial.message}
        </p>
        <div className="flex justify-end items-center gap-1 mt-2 opacity-40">
           <span className="text-[10px]">{testimonial.time}</span>
           <svg className="w-3 h-3 text-[#53BDEB]" viewBox="0 0 16 11" fill="currentColor">
             <path d="M15.01 3.316l-.478-.372a.365.365 0 00-.51.063L8.666 9.88a.32.32 0 01-.484.032l-.358-.325a.319.319 0 00-.484.032l-.378.48a.418.418 0 00.036.54l1.32 1.267a.32.32 0 00.484-.034l6.272-8.73a.366.366 0 00-.064-.512zm-4.1 0l-.478-.372a.365.365 0 00-.51.063L5.066 9.88a.32.32 0 01-.484.032L1.582 7.06a.365.365 0 00-.512.042l-.441.42a.377.377 0 00.044.551l4.256 3.731a.32.32 0 00.484-.034l6.272-8.73a.366.366 0 00-.064-.512z"/>
           </svg>
        </div>
      </div>
      
      <div className="bg-brand-wa-green/40 p-4 rounded-tl-2xl rounded-bl-2xl rounded-br-2xl shadow-xl border-white/5 border self-end -mt-2">
        <p className="text-sm text-gray-200 leading-relaxed">
          Ficamos felizes com o feedback! Segurança é nossa prioridade. 👍⚡
        </p>
        <div className="flex justify-end items-center gap-1 mt-2 opacity-50">
           <span className="text-[10px]">Agora mesmo</span>
           <svg className="w-3 h-3 text-[#53BDEB]" viewBox="0 0 16 11" fill="currentColor">
             <path d="M15.01 3.316l-.478-.372a.365.365 0 00-.51.063L8.666 9.88a.32.32 0 01-.484.032l-.358-.325a.319.319 0 00-.484.032l-.378.48a.418.418 0 00.036.54l1.32 1.267a.32.32 0 00.484-.034l6.272-8.73a.366.366 0 00-.064-.512zm-4.1 0l-.478-.372a.365.365 0 00-.51.063L5.066 9.88a.32.32 0 01-.484.032L1.582 7.06a.365.365 0 00-.512.042l-.441.42a.377.377 0 00.044.551l4.256 3.731a.32.32 0 00.484-.034l6.272-8.73a.366.366 0 00-.064-.512z"/>
           </svg>
        </div>
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Ricardo Silva",
      message: "Thiago, os meninos terminaram a instalação hoje. Ficou nota 10, tudo muito limpo e bem feito. O laudo já chegou no meu e-mail. Valeu mesmo!",
      time: "14:20",
      isOnline: true
    },
    {
      id: 2,
      name: "Síndica Regina - Cond. Solaris",
      message: "Bom dia TSL! Passando para agradecer a agilidade na adequação do nosso para-raios. O seguro do condomínio renovou sem problemas agora com o laudo de vocês. Recomendo muito!",
      time: "09:45",
      isOnline: false
    },
    {
      id: 3,
      name: "Engenheiro Marcos",
      message: "Trabalho técnico de excelência. Medição de aterramento feita com milímetro de precisão. Já estou indicando para outros projetos meus.",
      time: "16:15",
      isOnline: true
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-brand-dark overflow-hidden relative">
      <div className="absolute top-0 right-0 h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-primary font-bold text-xs uppercase tracking-[.3em] mb-4">DEPOIMENTOS REAIS</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white">Confiança de Quem Atendemos</h3>
          <p className="text-gray-500 mt-6 max-w-2xl mx-auto italic leading-relaxed">Feedback real dos nossos clientes sobre a qualidade e precisão do nosso trabalho técnico.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {testimonials.map((test) => (
            <WhatsappMockup key={test.id} testimonial={test} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-brand-dark text-white overflow-hidden relative">
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-primary opacity-[0.03] blur-[150px] rounded-full"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-brand-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">CONTATO DIRETO</h2>
            <h3 className="text-4xl md:text-6xl font-black mb-10 leading-tight">Pronto para proteger<br/>seu patrimônio?</h3>
            
            <div className="space-y-10 mb-12">
              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:border-brand-primary/50 transition-all">
                  <Phone className="text-brand-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white mb-1">WhatsApp / Comercial</h4>
                  <p className="text-gray-400 text-lg">(11) 96262-4894</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:border-brand-primary/50 transition-all">
                  <Mail className="text-brand-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white mb-1">E-mail Técnico</h4>
                  <p className="text-gray-400 text-lg">admtslsolucoes@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:border-brand-primary/50 transition-all">
                  <MapPin className="text-brand-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white mb-1">Área de Atuação</h4>
                  <p className="text-gray-400 text-lg">São Paulo, Litoral e Grande ABC</p>
                </div>
              </div>
            </div>

            <div className="flex gap-6">
              <a href="https://www.instagram.com/tslsolucoes/" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-full hover:bg-brand-primary hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://www.facebook.com/adequacaodecondominios" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-full hover:bg-brand-primary hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl relative"
          >
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,215,0,0.5)] z-20">
              <Zap className="text-white" size={32} />
            </div>
            
            <h4 className="text-2xl font-black mb-8 text-white">Solicite Vistoria</h4>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">Identificação</label>
                <input type="text" className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all placeholder:text-gray-700" placeholder="Seu Nome ou Condomínio" />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">WhatsApp</label>
                <input type="tel" className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all placeholder:text-gray-700" placeholder="(11) 99999-9999" />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">Serviço</label>
                <select className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-gray-400 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all appearance-none cursor-pointer">
                  <option className="bg-brand-dark">Novo Projeto SPDA</option>
                  <option className="bg-brand-dark">Adequação / Vistoria</option>
                  <option className="bg-brand-dark">Laudo de Para-raios</option>
                  <option className="bg-brand-dark">Outros</option>
                </select>
              </div>
              <button 
                type="button" 
                onClick={() => window.open('https://wa.me/5511962624894', '_blank')} 
                className="w-full bg-brand-primary text-white py-5 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,215,0,0.2)] mt-4"
              >
                Engenharia via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-gray-500 pt-16 pb-2 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <img 
              src="https://i.postimg.cc/bN9RdkZG/Chat-GPT-Image-12-05-2026-18-33-46.png" 
              alt="TSL Logo" 
              className="h-16 mb-8 drop-shadow-[0_0_20px_rgba(255,215,0,0.4)] transition-all cursor-pointer mix-blend-screen"
            />
            <p className="max-w-md text-sm leading-relaxed mb-8">
              A TSL SOLUÇÕES é referência nacional em proteção contra descargas atmosféricas. Unimos rigor técnico com alta tecnologia para blindar o seu patrimônio.
            </p>
            <div className="flex flex-wrap gap-4 uppercase tracking-[0.2em] text-[10px] font-black text-gray-400">
               <span>CREA-SP: 1293848-1</span>
               <span className="text-brand-primary">•</span>
               <span>CNPJ: 31.735.990/0001-30</span>
               <span className="text-brand-primary">•</span>
               <div className="flex items-center gap-1.5 text-white">
                 <Star size={12} className="fill-yellow-400 text-yellow-400" />
                 <span>4.9 Google Reviews</span>
                 <CheckCircle2 size={12} className="text-blue-500" />
               </div>
            </div>
          </div>
          <div>
            <h5 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-8">Navegação</h5>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#home" className="hover:text-brand-primary transition-colors">Infraestrutura</a></li>
              <li><a href="#services" className="hover:text-brand-primary transition-colors">Engenharia</a></li>
              <li><a href="#about" className="hover:text-brand-primary transition-colors">Expertise</a></li>
              <li><a href="#contact" className="hover:text-brand-primary transition-colors">Solicitação</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-8">Localização</h5>
            <div className="text-sm space-y-4 leading-relaxed">
              <p>📍 São Paulo - SP<br/>Grande ABC e Interior</p>
              <p className="text-white font-bold">📞 11 96262-4894</p>
              <p className="text-brand-primary text-xs font-bold uppercase tracking-widest">Atendimento 24/7</p>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase font-bold tracking-widest italic opacity-40">
          <p>© 2026 TSL SOLUÇÕES. Engenharia de Precisão.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white underline decoration-brand-primary underline-offset-4">Security Policy</a>
            <a href="#" className="hover:text-white underline decoration-brand-primary underline-offset-4">Legal Notice</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FloatingWhatsapp = () => {
  return (
    <a 
      href="https://wa.me/5511962624894" 
      target="_blank" 
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25d366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
    >
      <MessageCircle size={32} />
    </a>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Com qual frequência devo fazer a vistoria do para-raios?",
      a: "Segundo a NBR 5419, a inspeção visual deve ser feita anualmente. Já a inspeção completa com medições deve ocorrer a cada 3 anos para estruturas comuns e anualmente para estruturas com risco de exposição ou inflamáveis."
    },
    {
      q: "O laudo da TSL serve para o Corpo de Bombeiros?",
      a: "Sim! Nossos laudos são emitidos por engenheiros eletricistas registrados no CREA, acompanhados de ART (Anotação de Responsabilidade Técnica), sendo válidos para AVCB, Seguradoras e Prefeituras."
    },
    {
      q: "O que é SPDA?",
      a: "SPDA é o Sistema de Proteção contra Descargas Atmosféricas. Ele compõe o para-raios, o aterramento e as proteções contra surtos (DPS), visando proteger a estrutura e as pessoas."
    },
    {
      q: "Meu prédio é antigo, preciso trocar todo o sistema?",
      a: "Depende da vistoria. Muitas vezes é possível fazer apenas a adequação dos pontos críticos para atender à norma atual (NBR 5419:2015), sem necessidade de substituição total."
    }
  ];

  return (
    <section className="py-24 bg-brand-dark/30 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-black text-white">Dúvidas Frequentes</h3>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-2xl transition-all hover:border-brand-primary/30">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-6 text-left flex justify-between items-center transition-colors hover:bg-white/5"
              >
                <span className="font-bold text-gray-200 tracking-wide">{faq.q}</span>
                <ChevronRight className={`text-brand-primary transition-transform duration-300 ${openIndex === i ? 'rotate-90' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="min-h-screen bg-brand-dark immersive-bg selection:bg-brand-primary selection:text-white overflow-hidden">
      <AnimatePresence mode="wait">
        {showIntro ? (
          <Intro key="intro" onComplete={() => setShowIntro(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-full"
          >
            <Navbar />
            <Hero />
            
            {/* Client Carousel / Social Proof Section */}
            <div className="bg-white/5 py-12 border-y border-white/5 backdrop-blur-sm overflow-hidden">
              <div className="max-w-7xl mx-auto px-4">
                 <p className="text-center text-gray-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Empresas e Condomínios Protegidos pela TSL</p>
                 <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
                   <span className="font-display font-black text-2xl text-white tracking-tighter">SOLARIS</span>
                   <span className="font-display font-black text-2xl text-white tracking-tighter">CONDOVILA</span>
                   <span className="font-display font-black text-2xl text-white tracking-tighter">TECHINDUSTRY</span>
                   <span className="font-display font-black text-2xl text-white tracking-tighter">ECOVISTA</span>
                   <span className="font-display font-black text-2xl text-white tracking-tighter">PARQUE SUL</span>
                 </div>
              </div>
            </div>

            <Services />
            
            {/* visual Break / About Section */}
            <section id="about" className="py-32 relative overflow-hidden bg-brand-dark">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-20 items-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="aspect-video bg-white/5 rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative z-10 group">
                      <img 
                        src="https://images.unsplash.com/photo-1498084393753-b411b2d26b34?q=80&w=2070&auto=format&fit=crop" 
                        alt="Industrial maintenance"
                        className="w-full h-full object-cover opacity-20 grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-40"
                      />
                      <div className="absolute inset-0 flex items-center justify-center p-12 text-center text-white">
                        <div>
                          <Shield size={64} className="mx-auto mb-8 text-brand-primary" />
                          <h4 className="text-3xl font-black mb-6 italic leading-snug">"Segurança não é custo, é investimento no seu patrimônio."</h4>
                          <div className="w-12 h-0.5 bg-brand-primary mx-auto mb-4"></div>
                          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">— Thiago Rodrigues, Fundador</p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-primary/10 blur-3xl rounded-full"></div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                  >
                    <h2 className="text-brand-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">NOSSA HISTÓRIA</h2>
                    <h3 className="text-4xl md:text-5xl font-black mb-8 leading-tight">TSL SOLUÇÕES:<br/>Engenharia em Proteção</h3>
                    <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                      Referência em SPDA (Sistema de Proteção contra Descargas Atmosféricas) e adequação de condomínios em São Paulo e Grande ABC. Combinamos rigor técnico com atendimento ágil para garantir conformidade legal e segurança real.
                    </p>
                    <div className="space-y-6 mb-10">
                      {[
                        "Equipe Técnica Certificada (NR-10 / Elétrica)(Nr-35 / Altura)",
                        "Laudos assinados por Engenheiro Eletricista (ART)",
                        "Atendimento para Síndicos e Administradoras"
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4">
                          <div className="w-6 h-6 bg-brand-primary/10 text-brand-primary flex items-center justify-center rounded-full">
                             <CheckCircle2 size={14} />
                          </div>
                          <span className="font-medium text-gray-300">{item}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-6 p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                      <div className="w-16 h-16 bg-brand-primary flex items-center justify-center text-white rounded-xl shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                         <Zap size={32} />
                      </div>
                      <div>
                         <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Impacto Anual</p>
                         <p className="text-3xl font-black text-white">+500 Condomínios</p>
                         <p className="text-xs text-brand-primary font-bold">Protegidos com Excelência</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            <Testimonials />
            <Gallery />
            <FAQ />
            <Contact />
            <Footer />
            <FloatingWhatsapp />
            <AIAssistant />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
