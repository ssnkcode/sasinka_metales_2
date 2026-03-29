'use client';

import React, { useState, useEffect, useRef } from 'react';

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
  
  // REFERENCIA PARA AUTO-SCROLL
  const chatEndRef = useRef<HTMLDivElement>(null);

  // ESTADOS NUEVOS PARA VOZ
  const [voiceEnabled, setVoiceEnabled] = useState<boolean | null>(null);
  const [msgCount, setMsgCount] = useState(0);

  const [chatMessages, setChatMessages] = useState<{ text: string; isUser: boolean }[]>([
    { text: '¡Hola! Soy el asistente de Sasinka Metales. ¿En qué puedo ayudarte?', isUser: false }
  ]);
  const [userInput, setUserInput] = useState('');
  const [credentials, setCredentials] = useState({ email: '', pass: '' });
  
  const itemsPerPage = 12;
  const [form, setForm] = useState({ phone: '', name: '', city: '', street: '', height: '', msg: '' });

  // --- LÓGICA DE AUTO-SCROLL ---
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages]);

  // --- CARGA INICIAL Y LÓGICA DE SALUDO ---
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
    if (storedBot) {
      setBotKnowledge(JSON.parse(storedBot));
    } else {
      const linkWpp = "https://wa.me/543541682310";
      const linkMaps = "https://maps.app.goo.gl/p6aqZDFm3q7v8sdG7";
      const infoContacto = `\n\n📍 Ubicación: ${linkMaps}\n💬 WhatsApp: 3541682310\n🔗 Enlace: ${linkWpp}`;
      
      const respuestaPrecios = "Los precios varían según la distancia, si lo traen al depósito, si es en cantidad y qué cantidad. Por favor, enviame fotografías al WhatsApp para cotizarte." + infoContacto;
      
      const dataInicial = [
        { id: 1, pregunta: "1, precios, materiales, cuanto pagan, cuanto sale, valor, precio", respuesta: respuestaPrecios, estado: "active" },
        { id: 2, pregunta: "2, donde, direccion, ubicacion", respuesta: "Estamos en Santa María de Punilla, Villa Caeiro, Barrio Funes Este, Córdoba." + infoContacto, estado: "active" },
        { id: 3, pregunta: "3, horario, abrir, cerrar, cuando", respuesta: "Abrimos de Lunes a Sábados de 08:00 a 20:00 hs." + infoContacto, estado: "active" },
        { id: 4, pregunta: "4, retiran, domicilio, buscan", respuesta: "Si retiramos a domicilio. Decime qué materiales tenés y de qué zona sos para coordinar disponibilidad." + infoContacto, estado: "active" },
        { id: 5, pregunta: "5, dolar, blue, oficial, cotizacion", respuesta: "Consultando cotización..." + infoContacto, estado: "active" },
        { id: 6, pregunta: "6, clima, tiempo, llueve", respuesta: "Consultando clima..." + infoContacto, estado: "active" },
        { id: 12, pregunta: "bochas de heladera, motores, motores quemados, heladeras", respuesta: respuestaPrecios, estado: "active" },
        { id: 13, pregunta: "radiadores, radiador de cobre, radiador de aluminio", respuesta: respuestaPrecios, estado: "active" },
        { id: 14, pregunta: "formas de pago, como pagan, efectivo, transferencia", respuesta: "Pagamos en el acto y en efectivo apenas pesamos el material." + infoContacto, estado: "active" },
        { id: 15, pregunta: "chatarra pesada, hierro pesado, vigas, perfiles, hierro", respuesta: respuestaPrecios, estado: "active" },
        { id: 16, pregunta: "acero inoxidable, ollas, recortes de acero", respuesta: respuestaPrecios, estado: "active" },
        { id: 17, pregunta: "cables de cobre, cables con vaina, cable quemado, cobre, cobre por kilo", respuesta: respuestaPrecios, estado: "active" },
        { id: 18, pregunta: "lavarropas, cocinas, termotanques, linea blanca", respuesta: respuestaPrecios, estado: "active" },
        { id: 19, pregunta: "latas de cerveza, latitas, latas de aluminio, aluminio", respuesta: respuestaPrecios, estado: "active" },
        { id: 20, pregunta: "viruta, viruta de aluminio, viruta de bronce, tornilleria, bronce, plomo, plomo por kilo", respuesta: respuestaPrecios, estado: "active" },
        { id: 21, pregunta: "quien es el dueño, quien atiende, con quien hablo", respuesta: "Somos una empresa familiar. Te van a atender los dueños directamente." + infoContacto, estado: "active" }
      ];
      setBotKnowledge(dataInicial);
    }

    if (isBotOpen) {
      const hora = new Date().getHours();
      let saludo = "¡Hola!";
      if (hora >= 6 && hora < 13) saludo = "¡Buenos días!";
      else if (hora >= 13 && hora < 20) saludo = "¡Buenas tardes!";
      else saludo = "¡Buenas noches!";

      const msjBienvenida = `${saludo} Soy el asistente de Sasinka Metales. ¿En qué te puedo asesorar hoy? \n\nRespondé con el NÚMERO de tu consulta:\n1️⃣ Precios de materiales\n2️⃣ Nuestra ubicación\n3️⃣ Horarios de atención\n4️⃣ Retiros a domicilio\n5️⃣ Cotización del Dólar\n6️⃣ El Clima`;
      setChatMessages([{ text: msjBienvenida, isUser: false }]);
      
      if (voiceEnabled === null) {
        setTimeout(() => {
          setChatMessages(prev => [...prev, { text: "¿Te gustaría escuchar mis respuestas por voz o preferís solo leerlas? (Respondé 'voz' o 'leer')", isUser: false }]);
        }, 1500);
      }
    }
  }, [isBotOpen]);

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

  const hablar = (texto: string) => {
    if (!voiceEnabled) return;
    window.speechSynthesis.cancel();
    const textoLimpio = texto.replace(/(?:https?|ftp):\/\/[\n\S]+/g, ' punto de contacto web ');
    const utterance = new SpeechSynthesisUtterance(textoLimpio);
    utterance.lang = 'es-AR';
    window.speechSynthesis.speak(utterance);
  };

  // --- LÓGICA DEL BOT ---
  const handleBotSend = async () => {
    if (!userInput.trim()) return;
    const query = userInput.toLowerCase();

    if (voiceEnabled === null || (msgCount % 7 === 0 && msgCount !== 0)) {
      if (query.includes('si') || query.includes('escuchar') || query.includes('voz') || query.includes('sonido')) {
        setVoiceEnabled(true);
        const confirmMsg = "¡Genial! De ahora en más te voy a responder con voz.";
        setChatMessages(prev => [...prev, { text: userInput, isUser: true }, { text: confirmMsg, isUser: false }]);
        hablar(confirmMsg);
        setUserInput('');
        setMsgCount(msgCount + 1);
        return;
      } else if (query.includes('no') || query.includes('leer')) {
        setVoiceEnabled(false);
        setChatMessages(prev => [...prev, { text: userInput, isUser: true }, { text: "Entendido, solo lectura.", isUser: false }]);
        setUserInput('');
        setMsgCount(msgCount + 1);
        return;
      }
    }

    const newMsgs = [...chatMessages, { text: userInput, isUser: true }];
    setChatMessages(newMsgs);
    setUserInput('');

    let response = "";
    if (query === '5' || query.includes('dolar') || query.includes('blue')) {
      response = await getDolarPrices();
    } else if (query === '6' || query.includes('clima') || query.includes('tiempo')) {
      response = await getWeather();
    } else {
      const match = botKnowledge.find(k => 
        k.estado === 'active' && k.pregunta.split(',').some(kw => query === kw.trim().toLowerCase() || query.includes(kw.trim().toLowerCase()))
      );
      response = match ? match.respuesta : "No entiendo esa consulta. Elegí un número del menú o escribí tu duda. También podés consultarnos directamente al 3541682310.";
    }

    const finalResponse = response;

    const nextCount = msgCount + 1;
    setMsgCount(nextCount);

    setTimeout(() => { 
      setChatMessages(prev => {
        const updated = [...prev, { text: finalResponse, isUser: false }];
        if (nextCount % 7 === 0) {
          updated.push({ text: "¿Querés seguir escuchando las respuestas o preferís solo leerlas?", isUser: false });
        }
        return updated;
      });
      hablar(finalResponse);
    }, 500);
  };

  const scrollToSection = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  const displayedProducts = products.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const renderTextWithLinks = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, index) => 
      urlRegex.test(part) ? (
        <a key={index} href={part} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline break-all hover:text-blue-300">
          {part}
        </a>
      ) : part
    );
  };

  return (
    <div className={`${isDarkMode ? 'bg-zinc-950 text-white' : 'bg-zinc-50 text-zinc-900'} min-h-screen transition-colors duration-500`}>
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
        <section className="py-20">
          <h1 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-none text-red-700 opacity-90 mb-10">Metales <br/> SASINKA</h1>
          <p className={`${isDarkMode ? 'text-zinc-500' : 'text-zinc-600'} max-w-xl font-bold uppercase text-xs tracking-[0.4em] mb-20`}>Compramos chatarra, cobre, aluminio y más en el acto.</p>
        </section>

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

      {/* COMPONENTES FLOTANTES (Bot + WhatsApp) */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-row items-end gap-4">
        
        {/* BOTÓN WHATSAPP FLOTANTE */}
        <a 
          href="https://wa.me/543541682310" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-[#25D366] p-4 rounded-full shadow-2xl hover:scale-110 transition-all border-4 border-zinc-950 text-white flex items-center justify-center animate-bounce mb-2"
          style={{ animationDuration: '3s' }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.237 3.483 8.42-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.499-5.688-1.447l-6.308 1.647zm6.357-3.912l.356.211c1.556.921 3.345 1.408 5.178 1.409 5.454 0 9.894-4.44 9.897-9.896.001-2.644-1.029-5.13-2.901-7.001s-4.359-2.901-7.005-2.901c-5.454 0-9.894 4.44-9.897 9.896-.001 1.93.543 3.81 1.572 5.441l.231.366-1.01 3.693 3.78-.988z" />
          </svg>
        </a>

        {/* CONTENEDOR CHAT BOT */}
        {isBotOpen && (
          <div className={`w-[350px] h-[500px] border rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-300 mb-14 absolute bottom-16 right-0 ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
            <div className="bg-red-700 p-5 font-black italic text-[10px] uppercase flex justify-between text-white">
              <span>🤖 Sasi-Bot</span>
              <button onClick={() => setIsBotOpen(false)}>✕</button>
            </div>
            <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs">
              {chatMessages.map((m, i) => (
                <div key={i} className={`${m.isUser ? (isDarkMode ? 'ml-auto bg-zinc-800 text-white' : 'ml-auto bg-zinc-200 text-zinc-900') : 'mr-auto bg-red-900/20 text-red-600'} p-4 rounded-2xl max-w-[85%] whitespace-pre-wrap font-bold`}>
                  {renderTextWithLinks(m.text)}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
            <div className={`p-4 border-t flex gap-2 ${isDarkMode ? 'border-zinc-800' : 'border-zinc-100'}`}>
              <input value={userInput} onChange={e => setUserInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleBotSend()} placeholder="Escribí un número o consulta..." className={`flex-1 p-3 rounded-xl outline-none text-[10px] uppercase font-bold ${isDarkMode ? 'bg-zinc-800 text-white' : 'bg-zinc-100 text-zinc-900'}`} />
              <button onClick={handleBotSend} className="bg-red-700 px-4 rounded-xl text-white">▶</button>
            </div>
          </div>
        )}

        {/* BOTÓN DISPARADOR DEL BOT */}
        <button onClick={() => setIsBotOpen(!isBotOpen)} className="bg-red-700 p-5 rounded-full shadow-2xl hover:scale-110 transition border-4 border-zinc-950 text-white flex-shrink-0 mb-2">
          <span className="text-2xl">{isBotOpen ? '✕' : '🤖'}</span>
        </button>
      </div>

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