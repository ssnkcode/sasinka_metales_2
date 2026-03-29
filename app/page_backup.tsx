'use client';

import React, { useState, useEffect } from 'react';

// --- INTERFACES ---
interface Producto {
  id: number;
  name: string;
  image: string;
  category: string;
}

interface BotQA {
  id: number;
  pregunta: string;
  respuesta: string;
  estado: string;
}

export default function SasinkaLanding() {
  // --- ESTADOS ---
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isBotOpen, setIsBotOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [products, setProducts] = useState<Producto[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [botKnowledge, setBotKnowledge] = useState<BotQA[]>([]);
  const [chatMessages, setChatMessages] = useState<{ text: string; isUser: boolean }[]>([
    { text: '¡Hola! Soy el asistente de Sasinka Metales. ¿Querés saber el dólar, el clima o consultar por materiales?', isUser: false }
  ]);
  const [userInput, setUserInput] = useState('');
  const [credentials, setCredentials] = useState({ email: '', pass: '' });
  
  const itemsPerPage = 12;
  const [form, setForm] = useState({ phone: '', name: '', city: '', street: '', height: '', msg: '' });

  // --- CARGA INICIAL ---
  useEffect(() => {
    const storedProds = localStorage.getItem('sasinka_productos_cms');
    const defaultProds = [
      { id: 1, name: "Aluminio", image: "/cms/images/aluminio.jpg", category: "Aluminio" },
      { id: 2, name: "Cobre", image: "/cms/images/cobre.jpg", category: "Cobre" },
      { id: 3, name: "Hierro", image: "/cms/images/hierro.jpg", category: "Hierro" },
      { id: 4, name: "Bronce", image: "/cms/images/bronce.jpg", category: "Bronce" },
      { id: 5, name: "Acero Inoxidable", image: "/cms/images/aceroinoxidable.jpg", category: "Acero Inoxidable" },
      { id: 6, name: "Plomo", image: "/cms/images/plomo.jpg", category: "Plomo" },
      { id: 7, name: "Cables", image: "/cms/images/cables.jpg", category: "Cables" },
      { id: 8, name: "Caños", image: "/cms/images/canos.jpg", category: "Caños" },
      { id: 9, name: "Chatarra", image: "/cms/images/chatarra.jpg", category: "Chatarra" },
      { id: 10, name: "Máquinas", image: "/cms/images/maquinas.jpg", category: "Máquinas" },
      { id: 11, name: "Cartón", image: "/cms/images/carton.jpg", category: "Cartón" },
      { id: 12, name: "Antimonio", image: "/cms/images/antimonio.jpg", category: "Antimonio" },
    ];
    setProducts(storedProds ? JSON.parse(storedProds) : defaultProds);

    const storedBot = localStorage.getItem('bot_preguntas_sasinka');
    if (storedBot) setBotKnowledge(JSON.parse(storedBot));
  }, []);

  // --- APIS EXTERNAS ---
  const getDolarPrices = async () => {
    try {
      const res = await fetch('https://dolarapi.com/v1/dolares');
      const data = await res.json();
      const blue = data.find((d: any) => d.casa === 'blue');
      const oficial = data.find((d: any) => d.casa === 'oficial');
      return `💵 Cotización:\n• BLUE: Compra $${blue.compra} / Venta $${blue.venta}\n• OFICIAL: $${oficial.venta}`;
    } catch { return "No pude obtener el dólar ahora."; }
  };

  const getWeather = async () => {
    try {
      const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-31.2631&longitude=-64.4647&current_weather=true');
      const data = await res.json();
      const temp = data.current_weather.temperature;
      const code = data.current_weather.weathercode;
      let mensajeExtra = "¡Lindo día para chatarrerear!";
      if (code >= 51) mensajeExtra = "⚠️ ¡Che, apurate a traer el cartón que se larga el agua! 😂";
      return `☁️ Clima en Santa María: ${temp}°C. ${mensajeExtra}`;
    } catch { return "No pude ver cómo está el tiempo en la Villa."; }
  };

  // --- LÓGICA DEL BOT ---
  const handleBotSend = async () => {
    if (!userInput.trim()) return;
    const query = userInput.toLowerCase();
    const newMsgs = [...chatMessages, { text: userInput, isUser: true }];
    setChatMessages(newMsgs);
    setUserInput('');

    let response = "";
    if (query.includes('dolar') || query.includes('blue') || query.includes('cotizacion')) {
      response = await getDolarPrices();
    } else if (query.includes('clima') || query.includes('tiempo') || query.includes('llueve')) {
      response = await getWeather();
    } else {
      const match = botKnowledge.find(k => 
        k.estado === 'active' && k.pregunta.split(',').some(kw => query.includes(kw.trim().toLowerCase()))
      );
      response = match ? match.respuesta : "No entiendo esa consulta. Mandanos un WhatsApp al 3541-682310.";
    }
    setTimeout(() => { setChatMessages(prev => [...prev, { text: response, isUser: false }]); }, 500);
  };

  const scrollToSection = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  const displayedProducts = products.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className={`${isDarkMode ? 'bg-zinc-950 text-white' : 'bg-zinc-50 text-zinc-900'} min-h-screen transition-colors duration-500`}>
      
      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 p-6 border-b flex justify-between items-center backdrop-blur-xl ${isDarkMode ? 'bg-zinc-900/80 border-zinc-800' : 'bg-white/80 border-zinc-200'}`}>
        <div className="flex items-center gap-3 font-black text-red-600 text-2xl cursor-pointer" onClick={() => window.scrollTo(0,0)}>
          <span className="tracking-tighter italic">SASINKA</span>
        </div>
        <div className="flex items-center gap-6 text-[11px] font-bold uppercase tracking-widest">
          <button onClick={() => scrollToSection('materiales')} className={`hover:text-red-600 ${!isDarkMode && 'text-zinc-900'}`}>Materiales</button>
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="text-xl">{isDarkMode ? '🌞' : '🌙'}</button>
        </div>
      </nav>

      <main className="max-w-[1400px] mx-auto px-8 pt-32">
        {/* HERO */}
        <section className="py-20">
          <h1 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-none text-red-700 opacity-90 mb-10">Metales <br/> Punilla</h1>
          <p className={`${isDarkMode ? 'text-zinc-500' : 'text-zinc-600'} max-w-xl font-bold uppercase text-xs tracking-[0.4em] mb-20`}>Compramos chatarra, cobre, aluminio y más en el acto.</p>
        </section>

        {/* MATERIALES */}
        <section id="materiales" className="mb-40">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedProducts.map(p => (
              <div key={p.id} className={`group border rounded-[2rem] overflow-hidden transition-all duration-500 ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200 shadow-xl shadow-zinc-200/50'}`}>
                <div className="h-56 overflow-hidden">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-500" />
                </div>
                <div className="p-6">
                  <h3 className={`font-black uppercase italic mb-1 text-xl ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>{p.name}</h3>
                  <p className={`text-[10px] font-black uppercase tracking-widest mb-4 ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>Stock Disponible</p>
                  <button onClick={() => window.open(`https://wa.me/543541682310?text=Precio del ${p.name}`)} className={`w-full py-3 rounded-xl text-[10px] font-black uppercase transition ${isDarkMode ? 'bg-zinc-800 text-white hover:bg-red-700' : 'bg-zinc-100 text-zinc-900 hover:bg-red-700 hover:text-white'}`}>Consultar Precio</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* UBICACIÓN Y CONTACTO */}
        <section id="contact" className={`grid lg:grid-cols-2 gap-20 py-20 border-t ${isDarkMode ? 'border-zinc-900' : 'border-zinc-200'}`}>
          <div>
            <h2 className="text-5xl font-black italic uppercase mb-10">Ubicación</h2>
            <p className="text-zinc-500 mb-2 font-bold uppercase text-[10px] tracking-widest">Planta de Reciclaje</p>
            <p className={`text-2xl font-black ${!isDarkMode && 'text-zinc-900'}`}>Santa María de Punilla, Córdoba.</p>
          </div>
          <div className={`${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200 shadow-2xl'} p-10 rounded-[3rem] border`}>
              <h3 className={`font-black italic uppercase mb-6 ${!isDarkMode && 'text-zinc-900'}`}>Envianos un mensaje</h3>
              <input placeholder="Nombre" onChange={e => setForm({...form, name: e.target.value})} className={`w-full p-4 rounded-2xl mb-4 outline-none border transition ${isDarkMode ? 'bg-zinc-800 border-transparent focus:border-red-600' : 'bg-zinc-50 border-zinc-200 focus:border-red-600 text-zinc-900'}`} />
              <textarea placeholder="¿Qué materiales tenés?" onChange={e => setForm({...form, msg: e.target.value})} className={`w-full p-4 rounded-2xl mb-4 h-32 outline-none border transition resize-none ${isDarkMode ? 'bg-zinc-800 border-transparent focus:border-red-600' : 'bg-zinc-50 border-zinc-200 focus:border-red-600 text-zinc-900'}`} />
              <button onClick={() => window.open(`https://wa.me/543541682310?text=Hola, soy ${form.name}. ${form.msg}`)} className="w-full bg-red-700 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-red-600 text-white">Enviar WhatsApp</button>
          </div>
        </section>
      </main>

      {/* BOT CHAT - AHORA EN HORIZONTAL (LATERAL AL BOTÓN) */}
      <div className="fixed bottom-2 right-6 z-[100] flex flex-row items-end gap-4">
        {isBotOpen && (
          <div className={`w-[350px] h-[500px] border rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-300 ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
            <div className="bg-red-700 p-5 font-black italic text-[10px] uppercase flex justify-between text-white">
              <span>🤖 Sasi-Bot</span>
              <button onClick={() => setIsBotOpen(false)}>✕</button>
            </div>
            <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs">
              {chatMessages.map((m, i) => (
                <div key={i} className={`${m.isUser ? (isDarkMode ? 'ml-auto bg-zinc-800 text-white' : 'ml-auto bg-zinc-200 text-zinc-900') : 'mr-auto bg-red-900/20 text-red-600'} p-4 rounded-2xl max-w-[85%] whitespace-pre-wrap font-bold`}>
                  {m.text}
                </div>
              ))}
            </div>
            <div className={`p-4 border-t flex gap-2 ${isDarkMode ? 'border-zinc-800' : 'border-zinc-100'}`}>
              <input value={userInput} onChange={e => setUserInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleBotSend()} placeholder="Dólar o clima..." className={`flex-1 p-3 rounded-xl outline-none text-[10px] uppercase font-bold ${isDarkMode ? 'bg-zinc-800 text-white' : 'bg-zinc-100 text-zinc-900'}`} />
              <button onClick={handleBotSend} className="bg-red-700 px-4 rounded-xl text-white">▶</button>
            </div>
          </div>
        )}
        {/* BOTÓN SIEMPRE VISIBLE AL COSTADO */}
        <button onClick={() => setIsBotOpen(!isBotOpen)} className="bg-red-700 p-5 rounded-full shadow-2xl hover:scale-110 transition border-4 border-zinc-950 text-white flex-shrink-0 mb-2">
          <span className="text-2xl">{isBotOpen ? '✕' : '🤖'}</span>
        </button>
      </div>

      {/* LOGIN MODAL */}
      {isLoginOpen && (
        <div className="fixed inset-0 bg-zinc-950/90 backdrop-blur-md z-[200] flex items-center justify-center p-6">
          <div className={`p-12 rounded-[3rem] w-full max-w-md border text-center ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
            <h2 className="text-3xl font-black italic text-red-600 mb-8 uppercase">Acceso Admin</h2>
            <input type="email" placeholder="Usuario" onChange={e => setCredentials({...credentials, email: e.target.value})} className={`w-full p-4 rounded-xl mb-4 outline-none ${isDarkMode ? 'bg-zinc-800 text-white' : 'bg-zinc-100 text-zinc-900'}`} />
            <input type="password" placeholder="Clave" onChange={e => setCredentials({...credentials, pass: e.target.value})} className={`w-full p-4 rounded-xl mb-8 outline-none ${isDarkMode ? 'bg-zinc-800 text-white' : 'bg-zinc-100 text-zinc-900'}`} />
            <div className="flex flex-col gap-4">
              <button onClick={() => {
                if(credentials.email === 'ssnkcode@gmail.com' && credentials.pass === '1234') window.location.href = '/admin-bot';
                else alert("Datos incorrectos");
              }} className="bg-red-700 py-4 rounded-xl font-black uppercase text-white">Entrar</button>
              <button onClick={() => setIsLoginOpen(false)} className={`text-[10px] font-bold uppercase opacity-40 ${!isDarkMode && 'text-zinc-900'}`}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}