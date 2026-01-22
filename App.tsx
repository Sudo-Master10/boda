
import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Heart, 
  MessageCircle, 
  Music, 
  Camera, 
  ChevronDown,
  Users,
  Flower2,
  Car,
  Search,
  Mail,
  Sparkles
} from 'lucide-react';

// --- Hook de Máquina de Escribir ---
const useTypewriter = (text: string, speed: number = 100) => {
  const [displayText, setDisplayText] = useState('');
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayText(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);
  return displayText;
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const typewriterText = useTypewriter("UN AMOR PARA TODA LA VIDA", 100);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleConfirmWhatsApp = () => {
    const message = encodeURIComponent("¡Hola Ángel y Fernanda! Confirmo con muchísima alegría mi asistencia a su boda. ¡Nos vemos pronto!");
    window.open(`https://wa.me/521234567890?text=${message}`, '_blank');
  };

  return (
    <div className="flex flex-col w-full selection:bg-rose-100">
      {/* Barra de Navegación */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 py-5 flex justify-between items-center ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-xl text-gray-800' : 'bg-transparent text-white'}`}>
        <div className="font-serif-elegant text-2xl font-bold tracking-tighter flex items-center gap-1">
          <span className={scrolled ? 'text-rose-600' : 'text-rose-400'}>ESPOUSAL</span>
        </div>
        <div className="hidden md:flex gap-8 uppercase text-[10px] font-black tracking-[0.2em]">
          <a href="#" className="hover:text-rose-500 transition-colors">Inicio</a>
          <a href="#nosotros" className="hover:text-rose-500 transition-colors">Nosotros</a>
          <a href="#galeria" className="hover:text-rose-500 transition-colors">Galería</a>
          <a href="#ubicacion" className="hover:text-rose-500 transition-colors">Ubicación</a>
          <a href="#confirmar" className="hover:text-rose-500 transition-colors">Contacto</a>
          <Search size={16} className="cursor-pointer hover:text-rose-500 transition-colors" />
        </div>
        <div className="md:hidden">
          <Heart size={24} className={scrolled ? 'text-rose-600' : 'text-rose-400'} />
        </div>
      </nav>

      {/* Hero Section con Parallax */}
      <section className="parallax-section relative h-[110vh] w-full flex flex-col items-center justify-center text-center px-4 overflow-hidden" 
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop')` }}>
        
        <div className="max-w-5xl z-10 space-y-8 animate-fade-in">
          <div className="flex justify-center mb-4">
            <Sparkles className="text-amber-300 animate-pulse" size={32} />
          </div>
          
          <h1 className="text-white text-4xl md:text-8xl font-bold font-playfair uppercase tracking-tight leading-none drop-shadow-2xl">
            <span className="cursor-blink">{typewriterText}</span>
          </h1>
          
          <div className="max-w-2xl mx-auto space-y-6">
            <p className="text-amber-200 text-lg md:text-2xl font-script italic drop-shadow-lg">
              "Encontré en ti todo lo que no sabía que estaba buscando."
            </p>
            <p className="text-gray-100 text-sm md:text-base font-light leading-relaxed tracking-widest uppercase opacity-90 border-t border-b border-white/20 py-4">
              Ángel & Fernanda · 18 de Octubre, 2025
            </p>
          </div>
        </div>

        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/70">
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold">Desliza para ver más</p>
          <ChevronDown className="animate-bounce" size={32} strokeWidth={1} />
        </div>
      </section>

      {/* Sección Nosotros */}
      <section id="nosotros" className="py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-playfair mb-4">Bienvenido A <span className="text-gray-400 font-light">Nuestra Historia</span></h2>
          <div className="w-24 h-0.5 bg-rose-500 mx-auto mt-6"></div>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="text-left space-y-8">
            <h4 className="italic text-rose-500 font-serif text-xl">El comienzo de nuestro siempre...</h4>
            <h3 className="text-5xl font-bold font-playfair tracking-tighter leading-tight">NUESTRA BODA <br/> <span className="text-gray-300 font-light italic">Ángel & Fernanda</span></h3>
            
            <div className="bg-rose-50 border-l-4 border-rose-500 p-6 rounded-r-xl">
              <p className="text-gray-700 italic leading-relaxed">
                "Nuestra historia no es perfecta, pero es nuestra. Y hoy, con la bendición de nuestras familias, decidimos unir nuestros caminos para siempre."
              </p>
            </div>

            <div className="inline-block border-2 border-rose-500 px-6 py-3 text-rose-600 font-black uppercase text-[11px] tracking-[0.3em] hover:bg-rose-500 hover:text-white transition-all cursor-default">
              Detalles del Evento
            </div>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-600 font-semibold text-sm">
              <li className="flex items-center gap-3"><Flower2 size={18} className="text-rose-500" /> Arreglos Florales Exclusivos</li>
              <li className="flex items-center gap-3"><Calendar size={18} className="text-rose-500" /> 18 de Octubre, 2025</li>
              <li className="flex items-center gap-3"><Car size={18} className="text-rose-500" /> Recepción de Lujo</li>
              <li className="flex items-center gap-3"><Music size={18} className="text-rose-500" /> Orquesta en Vivo</li>
            </ul>
          </div>
          
          <div className="relative group">
            <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1000" 
                 alt="Momento Romántico" 
                 className="rounded-2xl shadow-[0_30px_60px_-12px_rgba(0,0,0,0.25)] w-full h-[600px] object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-amber-100 -z-10 rounded-full border border-amber-200"></div>
          </div>
        </div>
      </section>

      {/* Sección de Créditos Parallax */}
      <section className="parallax-section relative py-40 text-white text-center"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070&auto=format&fit=crop')` }}>
        
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-playfair mb-24">Momentos <span className="font-light text-rose-400">Inolvidables</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-6 group">
              <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center group-hover:bg-rose-500 transition-colors">
                <Camera size={32} />
              </div>
              <h3 className="text-6xl font-bold font-playfair">1,200</h3>
              <p className="uppercase tracking-[0.4em] text-rose-400 text-xs font-black">Fotos Capturadas</p>
            </div>
            <div className="space-y-6 group">
              <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center group-hover:bg-amber-500 transition-colors">
                <Heart size={32} />
              </div>
              <h3 className="text-6xl font-bold font-playfair">∞</h3>
              <p className="uppercase tracking-[0.4em] text-amber-400 text-xs font-black">Amor Infinito</p>
            </div>
            <div className="space-y-6 group">
              <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center group-hover:bg-rose-500 transition-colors">
                <Users size={32} />
              </div>
              <h3 className="text-6xl font-bold font-playfair">250</h3>
              <p className="uppercase tracking-[0.4em] text-rose-400 text-xs font-black">Invitados Especiales</p>
            </div>
          </div>
        </div>
      </section>

      {/* Galería de Fotos */}
      <section id="galeria" className="py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-playfair mb-4 uppercase tracking-tighter">Álbum <span className="text-gray-400 font-light italic">de Recuerdos</span></h2>
          <div className="w-24 h-1 bg-rose-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-1 space-y-6">
            <img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=600" className="w-full h-64 object-cover rounded-xl shadow-lg hover:grayscale transition-all duration-500" />
            <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600" className="w-full h-80 object-cover rounded-xl shadow-lg hover:grayscale transition-all duration-500" />
          </div>
          <div className="md:col-span-2 space-y-6">
            <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200" className="w-full h-[550px] object-cover rounded-xl shadow-2xl hover:grayscale transition-all duration-500" />
          </div>
          <div className="md:col-span-1 space-y-6">
            <img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=600" className="w-full h-80 object-cover rounded-xl shadow-lg hover:grayscale transition-all duration-500" />
            <img src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&q=80&w=600" className="w-full h-64 object-cover rounded-xl shadow-lg hover:grayscale transition-all duration-500" />
          </div>
        </div>
      </section>

      {/* Sección RSVP / Ubicación */}
      <section id="ubicacion" className="parallax-section relative py-40 flex flex-col items-center justify-center text-center px-4"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1507504031003-b417219a0fde?q=80&w=2070&auto=format&fit=crop')` }}>
        
        <div className="max-w-4xl w-full bg-white/10 backdrop-blur-xl p-8 md:p-16 rounded-[2rem] border border-white/20 shadow-2xl text-white">
          <h2 className="text-4xl md:text-6xl font-playfair mb-12">Confirma <span className="font-light text-amber-300 italic">Tu Presencia</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-black/30 p-8 rounded-2xl border border-white/10 text-left hover:border-rose-500 transition-colors group">
              <div className="w-12 h-12 bg-rose-500/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-rose-500 transition-colors">
                <Calendar size={24} />
              </div>
              <h4 className="font-bold text-rose-400 uppercase tracking-[0.2em] text-[10px] mb-2">Misa de Acción de Gracias</h4>
              <p className="text-lg font-playfair">Catedral Metropolitana</p>
              <p className="text-gray-400 text-xs mt-1">17:00 HRS · Centro Histórico</p>
              <p className="mt-6 text-[10px] uppercase font-black tracking-widest border-b-2 border-rose-500 pb-1 inline-block">Plaza de la Constitución, CDMX</p>
            </div>
            <div className="bg-black/30 p-8 rounded-2xl border border-white/10 text-left hover:border-amber-500 transition-colors group">
              <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-amber-500 transition-colors">
                <Music size={24} />
              </div>
              <h4 className="font-bold text-amber-400 uppercase tracking-[0.2em] text-[10px] mb-2">Recepción & Fiesta</h4>
              <p className="text-lg font-playfair">Hacienda de los Morales</p>
              <p className="text-gray-400 text-xs mt-1">19:30 HRS · Polanco</p>
              <p className="mt-6 text-[10px] uppercase font-black tracking-widest border-b-2 border-amber-500 pb-1 inline-block">Vázquez de Mella 525, CDMX</p>
            </div>
          </div>

          <div className="max-w-xl mx-auto space-y-8">
            <p className="text-lg text-gray-200 font-light">
              Favor de confirmarnos tu asistencia antes del <span className="text-rose-400 font-bold">15 de Septiembre</span>.
            </p>
            <button 
              onClick={handleConfirmWhatsApp}
              className="group relative inline-flex items-center justify-center gap-4 px-12 py-6 bg-rose-600 text-white rounded-full font-black text-sm tracking-[0.3em] shadow-[0_20px_40px_-10px_rgba(225,29,72,0.5)] hover:bg-rose-700 hover:scale-105 active:scale-95 transition-all w-full md:w-auto"
            >
              <MessageCircle className="w-6 h-6" />
              CONFIRMAR ASISTENCIA
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="confirmar" className="bg-[#0a0a0a] text-white pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-500 to-transparent opacity-50"></div>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          <div className="space-y-8">
            <h3 className="font-playfair text-3xl text-rose-500">Espousal</h3>
            <p className="text-gray-500 text-sm leading-relaxed font-light">
              Ángel y Fernanda. Juntos estamos construyendo un hogar donde el amor sea el cimiento y la alegría el techo que nos proteja. Gracias por ser testigos de nuestro amor.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-rose-600 hover:border-rose-600 transition-all cursor-pointer"><Users size={16} /></div>
              <div className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-rose-600 hover:border-rose-600 transition-all cursor-pointer"><Heart size={16} /></div>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="font-playfair text-xl border-b border-white/10 pb-4">Contacto</h3>
            <div className="space-y-6 text-gray-500 text-sm">
              <div className="flex items-start gap-4">
                <MapPin size={20} className="text-rose-500 flex-shrink-0" />
                <p>Av. Revolución 123, <br/>Tijuana, BC, México.</p>
              </div>
              <div className="flex items-center gap-4">
                <Clock size={20} className="text-rose-500" />
                <p>Octubre 18, 2025 · 17:00</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail size={20} className="text-rose-500" />
                <p>hola@angelyfer.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-600 text-[10px] font-bold uppercase tracking-widest">
          <p>© 2025 ÁNGEL & FERNANDA · NUESTRA BODA</p>
        </div>
      </footer>

      {/* Botón flotante WhatsApp */}
      <button 
        onClick={handleConfirmWhatsApp}
        className="fixed bottom-10 right-10 bg-[#25D366] text-white p-5 rounded-full shadow-[0_20px_40px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all z-50 group overflow-hidden"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        <MessageCircle size={36} className="relative z-10" />
      </button>
    </div>
  );
};

export default App;
