import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, ChevronDown } from 'lucide-react';

const PRODUCTS = [
  {
    title: "Prata 925",
    description: "A Prata 925 é uma liga de 92,5% de prata pura e 7,5% de metais resistentes, a vantagem da Prata 925 que é Hipoalergênica, tem alta durabilidade e brilho eterno."
  },
  {
    title: "Semijoias com banho de ouro",
    description: "As semijoias recebem camadas de ouro real sobre uma base de metal, unindo sofisticação e resistência, trazendo aparência de joia maciça, alta durabilidade e são hipoalergênicas."
  },
  {
    title: "Semijoias com banho de ródio",
    description: "As semijoias com banho de ródio recebem uma camada desse metal nobre para brilho extra e proteção, trazendo um brilho espelhado intenso, altíssima resistência à oxidação, e também sendo hipoalergênicas."
  }
];

const CATALOG_IMAGES = [
  "https://linkbioinsta.com/wp-content/uploads/2026/02/Semijopias_Oh-My-God.jpeg",
  "https://linkbioinsta.com/wp-content/uploads/2026/02/Prata-925_Oh-My-God.jpeg",
  "https://linkbioinsta.com/wp-content/uploads/2026/02/Prata-925_Oh-My-God_Danbury.jpeg",
  "https://linkbioinsta.com/wp-content/uploads/2026/02/SemiJoias_Oh-My-God_Danbury.jpeg"
];

const FAQS = [
  {
    question: "Prata 925 escurece?",
    answer: "Sim, e isso é normal. O escurecimento (oxidação) é um processo químico natural resultante do contato da prata com o enxofre presente no ar, no suor, em perfumes ou produtos de limpeza. A boa notícia é que, diferentemente de bijuterias, o escurecimento da prata 925 é apenas superficial e sai com uma limpeza adequada."
  },
  {
    question: "Como saber se a peça é prata 925 de verdade?",
    answer: "• Contraste (Marcação): Procure por um carimbo minúsculo com os números \"925\".\n• Teste do Ímã: A prata não é magnética. Se o ímã grudar na peça, ela contém ferro ou níquel e não é prata legítima.\n• Olfato: Prata de verdade não tem cheiro metálico forte. Se tiver cheiro de cobre ou latão, desconfie."
  },
  {
    question: "Vocês fazem entrega em todo os Estados Unidos?",
    answer: "Sim! Entregamos para todo os Estados Unidos com frete Fixo!"
  },
  {
    question: "Qual a diferença entre semijoia e bijuteria?",
    answer: "A semijoia possui uma base de metal de alta qualidade que recebe várias camadas de ouro real ou ródio (processo de galvanoplastia), além de uma camada de verniz protetor. Já a bijuteria recebe apenas uma \"pintura\" metálica superficial (banho flash), oxidando e causando alergias muito mais rápido."
  },
  {
    question: "O que fazer para a minha semijoia durar mais?",
    answer: "O segredo é evitar o \"trio inimigo\": umidade, suor excessivo e produtos químicos.\n• Retire as peças ao tomar banho, entrar na piscina ou mar.\n• Passe perfume e espere secar antes de colocar a joia.\n• Limpe suavemente com uma flanela seca após o uso para remover resíduos de pele."
  }
];

const WHATSAPP_LINK = "https://wa.me/12039172571?text=Oi%20Ang%C3%A9lica%20vim%20pelo%20Bio%20Link%20do%20Instagram";

const GOOGLE_REVIEWS_URL = "https://www.google.com/search?client=safari&hs=Od49&sca_esv=48cff7b3afdc9477&channel=iphone_bm&biw=430&bih=729&sxsrf=ANbL-n7ZuQoi-igDMXLBln6iWZz8Hpe1rw:1771884608747&q=avalia%C3%A7%C3%B5es+sobre+omg+pratas+bethel&uds=ALYpb_nIwsMAjp0Ap_SswkfwHRTcCI-yq_YA7NgdppqQtzJohNiwN30OKNHz2R7egic1vxDoULYrA4igQOKBelhnOZRquvEG3H_A4e1XTqmpw2ISpfXjbQzfxRB1k4CxpI6j_pX1vnKMBdw4h0txgE8InQnIa6Uu6i3-PRjrdlzAnfoltRtUsLfcKjfPIqz9RxE4Q6a5hse3VwfoWsEywyFT4NhpziVK_QO5hbm-9iYyDE72DOpDQderMI7omnoJCbm2REasC-pv5SpdQVUgTBhPwvc3fr2fhmX2BeTOMw99FFYSkXyszvufmawYDYmbsINvHyAV5LmZOyg5pwetGdg7cO-oaJ_jvtvPWn5p9hmutihXMzN0SPlXrHSAKf9K5o8HJnjww5CAyiP7t5OOPLCXzatO8ZJlA4KH5OE3R9Hgpe3J53W1vUo&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOZ0aoR-vEkvEt-xrMlS78rUOnDq4dDdfckxlUKtQYl1Q2CfypMm0CuIvGVj_jSOhFHs99gEoqiqbHTffmixMyMxwqxuIMfJiV6srftu55LnU9p8fFg%3D%3D&sa=X&ved=2ahUKEwiCwb_F0PCSAxULhIkEHY1qMesQk8gLegQIEhAB&ictx=1&stq=1&cs=1&lei=QNCcaYKhLYuIptQPjdXF2Q4#ebo=3";

const TRANSLATIONS = {
  pt: {
    heroTitle: "Oh My God!",
    heroSubtitle: "Pratas e Semijoias",
    heroLocation: "Prata 925 e semijoias com banho de ouro e ródio em Danbury, CT – EUA",
    heroQuote: "\"A Pratas Oh My God nasceu da minha visão de que acessórios certos não enfeitam, eles posicionam.\"",
    btnTalk: "Fale Comigo",
    btnGroup: "Grupo Prateadas Oh My God!",
    aboutTitle: "Quem está por trás da OMG",
    aboutSubtitle: "Intensidade com propósito em cada detalhe.",
    aboutP1: "Sou Angélica, empreendedora apaixonada por elegância que se sente, não que se anuncia.",
    aboutP2: "Criei a Pratas Oh My God há 4 anos para mulheres que entendem que cada detalhe comunica.",
    aboutP3: "Mais do que acessórios, entrego presença, identidade e confiança.",
    aboutQuote: "\"Porque quando você se sente bem com o que usa, você não pede espaço, você ocupa.\"",
    productsTitle: "Pratas e Semijoias",
    products: [
      {
        title: "Prata 925",
        description: "A Prata 925 é uma liga de 92,5% de prata pura e 7,5% de metais resistentes. A vantagem da Prata 925 é que é hipoalergênica, tem alta durabilidade e brilho eterno."
      },
      {
        title: "Semijoias com banho de ouro",
        description: "As semijoias recebem camadas de ouro real sobre uma base de metal, unindo sofisticação e resistência, trazendo a aparência de joia maciça, alta durabilidade e são hipoalergênicas."
      },
      {
        title: "Semijoias com banho de ródio",
        description: "As semijoias com banho de ródio recebem uma camada desse metal nobre para brilho extra e proteção, trazendo um brilho espelhado intenso, altíssima resistência à oxidação, e também sendo hipoalergênicas."
      }
    ],
    catalogTitle: "Nosso Catálogo OMG!",
    catalogDesc: "Peças exclusivas que unem sofisticação e brilho para realçar sua essência única.",
    btnCatalog: "Catálogo Pratas & Semijoias",
    faqTitle: "Dúvidas Frequentes",
    faqs: [
      {
        question: "Prata 925 escurece?",
        answer: "Sim, e isso é normal. O escurecimento (oxidação) é um processo químico natural resultante do contato da prata com o enxofre presente no ar, no suor, em perfumes ou produtos de limpeza. A boa notícia é que, diferentemente de bijuterias, o escurecimento da prata 925 é apenas superficial e sai com uma limpeza adequada."
      },
      {
        question: "Como saber se a peça é prata 925 de verdade?",
        answer: "• Contraste (Marcação): Procure por um carimbo minúsculo com os números \"925\".\n• Teste do Ímã: A prata não é magnética. Se o ímã grudar na peça, ela contém ferro ou níquel e não é prata legítima.\n• Olfato: Prata de verdade não tem cheiro metálico forte. Se tiver cheiro de cobre ou latão, desconfie."
      },
      {
        question: "Vocês fazem entrega em todos os Estados Unidos?",
        answer: "Sim! Entregamos para todos os Estados Unidos com frete fixo!"
      },
      {
        question: "Qual a diferença entre semijoia e bijuteria?",
        answer: "A semijoia possui uma base de metal de alta qualidade que recebe várias camadas de ouro real ou ródio (processo de galvanoplastia), além de uma camada de verniz protetor. Já a bijuteria recebe apenas uma \"pintura\" metálica superficial (banho flash), oxidando e causando alergias muito mais rápido."
      },
      {
        question: "O que fazer para a minha semijoia durar mais?",
        answer: "O segredo é evitar o \"trio inimigo\": umidade, suor excessivo e produtos químicos.\n• Retire as peças ao tomar banho, entrar na piscina ou mar.\n• Passe perfume e espere secar antes de colocar a joia.\n• Limpe suavemente com uma flanela seca após o uso para remover resíduos de pele."
      }
    ],
    hoursTitle: "Horário de Atendimento",
    hoursDesc: "Nosso atendimento é com hora marcada. Clique no botão abaixo e agende seu horário.",
    btnSchedule: "Marcar agora",
    locationTitle: "Localização & Avaliações",
    btnReview: "Avalie a OMG no Google",
    footerTitle: "Oh My God!",
    footerSubtitle: "Pratas e Semijoias",
    paymentTitle: "Formas de Pagamento",
    rights: "Todos os direitos reservados."
  },
  en: {
    heroTitle: "Oh My God!",
    heroSubtitle: "Silver & Semi-Jewelry",
    heroLocation: "925 Silver and gold/rhodium plated semi-jewelry in Danbury, CT – USA",
    heroQuote: "\"Oh My God Silver was born from my vision that the right accessories don't just decorate, they position you.\"",
    btnTalk: "Talk to Me",
    btnGroup: "Oh My God! Silver Group",
    aboutTitle: "Who is behind OMG",
    aboutSubtitle: "Intensity with purpose in every detail.",
    aboutP1: "I'm Angélica, an entrepreneur passionate about elegance that is felt, not announced.",
    aboutP2: "I created Oh My God Silver 4 years ago for women who understand that every detail communicates.",
    aboutP3: "More than accessories, I deliver presence, identity, and confidence.",
    aboutQuote: "\"Because when you feel good about what you wear, you don't ask for space, you occupy it.\"",
    productsTitle: "Silver & Semi-Jewelry",
    products: [
      {
        title: "925 Silver",
        description: "925 Silver is an alloy of 92.5% pure silver and 7.5% resistant metals. The advantage of 925 Silver is that it is hypoallergenic, has high durability, and eternal shine."
      },
      {
        title: "Gold Plated Semi-Jewelry",
        description: "Semi-jewelry receives layers of real gold over a metal base, combining sophistication and resistance, bringing the appearance of solid jewelry, high durability, and being hypoallergenic."
      },
      {
        title: "Rhodium Plated Semi-Jewelry",
        description: "Rhodium-plated semi-jewelry receives a layer of this noble metal for extra shine and protection, bringing an intense mirror shine, very high resistance to oxidation, and also being hypoallergenic."
      }
    ],
    catalogTitle: "Our OMG Catalog!",
    catalogDesc: "Exclusive pieces that combine sophistication and shine to highlight your unique essence.",
    btnCatalog: "Silver & Semi-Jewelry Catalog",
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        question: "Does 925 Silver darken?",
        answer: "Yes, and this is normal. Darkening (oxidation) is a natural chemical process resulting from the contact of silver with sulfur present in the air, sweat, perfumes, or cleaning products. The good news is that, unlike costume jewelry, the darkening of 925 silver is only superficial and comes off with proper cleaning."
      },
      {
        question: "How to know if the piece is real 925 silver?",
        answer: "• Hallmark (Marking): Look for a tiny stamp with the numbers \"925\".\n• Magnet Test: Silver is not magnetic. If the magnet sticks to the piece, it contains iron or nickel and is not legitimate silver.\n• Smell: Real silver does not have a strong metallic smell. If it smells like copper or brass, be suspicious."
      },
      {
        question: "Do you deliver throughout the United States?",
        answer: "Yes! We deliver throughout the United States with Fixed shipping!"
      },
      {
        question: "What is the difference between semi-jewelry and costume jewelry?",
        answer: "Semi-jewelry has a high-quality metal base that receives several layers of real gold or rhodium (electroplating process), plus a layer of protective varnish. Costume jewelry receives only a superficial metallic \"paint\" (flash bath), oxidizing and causing allergies much faster."
      },
      {
        question: "What to do to make my semi-jewelry last longer?",
        answer: "The secret is to avoid the \"enemy trio\": humidity, excessive sweat, and chemicals.\n• Remove pieces when bathing, entering the pool or sea.\n• Apply perfume and wait for it to dry before putting on the jewelry.\n• Clean gently with a dry flannel after use to remove skin residues."
      }
    ],
    hoursTitle: "Opening Hours",
    hoursDesc: "Service by appointment, click the button below and make your appointment.",
    btnSchedule: "Book Now",
    locationTitle: "Location & Reviews",
    btnReview: "Rate OMG on Google",
    footerTitle: "Oh My God!",
    footerSubtitle: "Silver & Semi-Jewelry",
    paymentTitle: "Payment Methods",
    rights: "All rights reserved."
  },
  es: {
    heroTitle: "Oh My God!",
    heroSubtitle: "Plata y Semijoyas",
    heroLocation: "Plata 925 y semijoyas bañadas en oro y rodio en Danbury, CT – EE. UU.",
    heroQuote: "\"Platas Oh My God nació de mi visión de que los accesorios correctos no adornan, posicionan.\"",
    btnTalk: "Habla Conmigo",
    btnGroup: "Grupo Plateadas Oh My God!",
    aboutTitle: "Quién está detrás de OMG",
    aboutSubtitle: "Intensidad con propósito en cada detalle.",
    aboutP1: "Soy Angélica, emprendedora apasionada por la elegancia que se siente, no que se anuncia.",
    aboutP2: "Creé Platas Oh My God hace 4 años para mujeres que entienden que cada detalle comunica.",
    aboutP3: "Más que accesorios, entrego presencia, identidad y confianza.",
    aboutQuote: "\"Porque cuando te sientes bien con lo que usas, no pides espacio, lo ocupas.\"",
    productsTitle: "Plata y Semijoyas",
    products: [
      {
        title: "Plata 925",
        description: "La Plata 925 es una aleación de 92.5% de plata pura y 7.5% de metales resistentes. La ventaja de la Plata 925 es que es hipoalergénica, tiene alta durabilidad y brillo eterno."
      },
      {
        title: "Semijoyas con baño de oro",
        description: "Las semijoyas reciben capas de oro real sobre una base de metal, uniendo sofisticación y resistencia, trayendo apariencia de joya maciza, alta durabilidad y son hipoalergénicas."
      },
      {
        title: "Semijoyas con baño de rodio",
        description: "Las semijoyas con baño de rodio reciben una capa de este metal noble para brillo extra y protección, trayendo un brillo espejado intenso, altísima resistencia a la oxidación, y también siendo hipoalergénicas."
      }
    ],
    catalogTitle: "¡Nuestro Catálogo OMG!",
    catalogDesc: "Piezas exclusivas que unen sofisticación y brillo para realzar su esencia única.",
    btnCatalog: "Catálogo Plata y Semijoyas",
    faqTitle: "Preguntas Frecuentes",
    faqs: [
      {
        question: "¿La Plata 925 se oscurece?",
        answer: "Sí, y esto es normal. El oscurecimiento (oxidación) es un proceso químico natural resultante del contacto de la plata con el azufre presente en el aire, en el sudor, en perfumes o productos de limpieza. La buena noticia es que, a diferencia de la bisutería, el oscurecimiento de la plata 925 es solo superficial y sale con una limpieza adecuada."
      },
      {
        question: "¿Cómo saber si la pieza es plata 925 de verdad?",
        answer: "• Contraste (Marcado): Busque un sello minúsculo con los números \"925\".\n• Prueba del Imán: La plata no es magnética. Si el imán se pega a la pieza, contiene hierro o níquel y no es plata legítima.\n• Olfato: La plata de verdad no tiene olor metálico fuerte. Si huele a cobre o latón, desconfíe."
      },
      {
        question: "¿Hacen entregas en todo Estados Unidos?",
        answer: "¡Sí! ¡Entregamos a todo Estados Unidos con envío Fijo!"
      },
      {
        question: "¿Cuál es la diferencia entre semijoya y bisutería?",
        answer: "La semijoya tiene una base de metal de alta calidad que recibe varias capas de oro real o rodio (proceso de galvanoplastia), además de una capa de barniz protector. La bisutería recibe solo una \"pintura\" metálica superficial (baño flash), oxidándose y causando alergias mucho más rápido."
      },
      {
        question: "¿Qué hacer para que mi semijoya dure más?",
        answer: "El secreto es evitar el \"trío enemigo\": humedad, sudor excesivo y productos químicos.\n• Retire las piezas al bañarse, entrar a la piscina o al mar.\n• Aplique perfume y espere a que se seque antes de ponerse la joya.\n• Limpie suavemente con una franela seca después del uso para eliminar residuos de piel."
      }
    ],
    hoursTitle: "Horario de Atención",
    hoursDesc: "Atención con cita previa, haga clic en el botón de abajo y programe su cita.",
    btnSchedule: "Agendar ahora",
    locationTitle: "Ubicación y Reseñas",
    btnReview: "Califica a OMG en Google",
    footerTitle: "Oh My God!",
    footerSubtitle: "Plata y Semijoyas",
    paymentTitle: "Formas de Pago",
    rights: "Todos los derechos reservados."
  }
};

export default function App() {
  const [showFloatingBtn, setShowFloatingBtn] = useState(false);
  const [openProductIndex, setOpenProductIndex] = useState<number | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [language, setLanguage] = useState<'pt' | 'en' | 'es'>('pt');

  const t = TRANSLATIONS[language];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowFloatingBtn(true);
      } else {
        setShowFloatingBtn(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } },
  };

  return (
    <div className="min-h-screen bg-[#E9E4DC] font-sans flex justify-center selection:bg-brand-primary selection:text-white">
      {/* Mobile Container */}
      <div className="w-full max-w-[480px] bg-brand-bg-soft min-h-screen relative overflow-hidden shadow-2xl shadow-black/5">
        
        {/* Language Switcher */}
        <div className="absolute top-4 right-4 z-50 flex gap-2">
          <button 
            onClick={() => setLanguage('pt')} 
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${language === 'pt' ? 'bg-[#C59D8E] text-white border-[#C59D8E] scale-110 shadow-md' : 'bg-white/30 text-brand-text border-white/40 hover:bg-white/50 backdrop-blur-sm'}`}
            title="Português"
          >
            <span className="text-[0.65rem] font-bold tracking-wider">BR</span>
          </button>
          <button 
            onClick={() => setLanguage('en')} 
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${language === 'en' ? 'bg-[#C59D8E] text-white border-[#C59D8E] scale-110 shadow-md' : 'bg-white/30 text-brand-text border-white/40 hover:bg-white/50 backdrop-blur-sm'}`}
            title="English"
          >
            <span className="text-[0.65rem] font-bold tracking-wider">US</span>
          </button>
          <button 
            onClick={() => setLanguage('es')} 
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${language === 'es' ? 'bg-[#C59D8E] text-white border-[#C59D8E] scale-110 shadow-md' : 'bg-white/30 text-brand-text border-white/40 hover:bg-white/50 backdrop-blur-sm'}`}
            title="Español"
          >
            <span className="text-[0.65rem] font-bold tracking-wider">ES</span>
          </button>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Hero Image Section */}
          <motion.section variants={itemVariants} className="w-full mb-8">
            <div className="relative w-full aspect-[4/5] overflow-hidden shadow-lg shadow-brand-text/10 rounded-b-[3rem]">
              <img 
                src="https://linkbioinsta.com/wp-content/uploads/2026/02/Oh-My-God_Silver-Jewelry_Bethel-CT.jpeg" 
                alt="Angélica Alves - Oh My God! Pratas e Semijóias" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Elegant gradient overlay at the bottom of the image */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </motion.section>

          {/* Text Block Section */}
          <motion.section variants={itemVariants} className="px-6 text-center flex flex-col items-center w-full">
            <h1 className="font-serif text-3xl font-semibold text-brand-text mb-3 tracking-tight">
              {t.heroTitle} <br/>
              <span className="text-2xl font-medium italic text-brand-text/90">{t.heroSubtitle}</span>
            </h1>
            
            <p className="text-xs text-brand-text/70 font-medium mb-6 max-w-[280px] uppercase tracking-wide leading-relaxed">
              {t.heroLocation}
            </p>
            
            <div className="w-12 h-[1px] bg-brand-primary/40 mb-6"></div>
            
            <p className="text-[1.05rem] leading-relaxed text-brand-text italic font-serif mb-10 px-4">
              {t.heroQuote}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col items-center gap-4 mb-16 w-full max-w-xs">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#C59D8E] hover:bg-[#B97A66] text-white rounded-full py-3 px-6 flex items-center justify-center shadow-lg shadow-[#C59D8E]/30 transition-all duration-300"
              >
                <span className="font-medium text-sm tracking-widest uppercase">{t.btnTalk}</span>
              </motion.a>

              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://chat.whatsapp.com/KL9JzCi0h8g2k1ywZhM7Kb?mode=gi_t"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-white/80 hover:bg-white text-brand-text border border-brand-text/10 rounded-full py-3 px-6 flex items-center justify-center shadow-md shadow-black/5 backdrop-blur-sm transition-all duration-300"
              >
                <span className="font-medium text-xs tracking-wider uppercase">{t.btnGroup}</span>
              </motion.a>
            </div>
          </motion.section>

          {/* Sobre Mim Section */}
          <motion.section 
            variants={itemVariants} 
            className="w-full px-6 py-10 bg-white/50 backdrop-blur-sm rounded-t-[3rem] shadow-inner shadow-black/5"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 mb-4 rounded-full overflow-hidden shadow-md border-2 border-white">
                <img 
                  src="https://linkbioinsta.com/wp-content/uploads/2026/02/Logo_OH-My-God-.jpeg" 
                  alt="Oh My God Logo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h2 className="text-[0.65rem] font-bold tracking-[0.15em] text-brand-text/60 uppercase mb-2">
                {t.aboutTitle}
              </h2>
              <h3 className="font-serif text-xl text-brand-text italic mb-6 leading-tight tracking-tight">
                {t.aboutSubtitle}
              </h3>

              <div className="space-y-4 text-brand-text/80 text-[0.85rem] leading-snug font-light tracking-tight">
                <p dangerouslySetInnerHTML={{ __html: t.aboutP1.replace('Angélica', '<strong class="font-medium text-brand-text">Angélica</strong>') }} />

                <p dangerouslySetInnerHTML={{ __html: t.aboutP2.replace('Pratas Oh My God', '<strong class="font-medium text-brand-text">Pratas Oh My God</strong>') }} />

                <p>
                  {t.aboutP3}
                </p>

                <div className="py-4 px-4 my-2 border-y border-brand-primary/10 bg-brand-bg-soft/30">
                  <p className="font-serif italic text-[0.95rem] text-brand-text leading-snug">
                    {t.aboutQuote}
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Pratas e SemiJóias Section */}
          <motion.section 
            variants={itemVariants} 
            className="w-full px-6 py-12 bg-[#E9E4DC] relative z-10 -mt-8 pt-16"
          >
            <h2 className="font-serif text-2xl text-brand-text text-center mb-8 italic">
              {t.productsTitle}
            </h2>

            <div className="space-y-4">
              {t.products.map((product, index) => (
                <motion.div 
                  key={index}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-brand-text/5"
                  initial={false}
                >
                  <button
                    onClick={() => setOpenProductIndex(openProductIndex === index ? null : index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left group"
                  >
                    <span className="font-medium text-brand-text text-sm tracking-wide uppercase group-hover:text-brand-primary transition-colors">
                      {product.title}
                    </span>
                    <ChevronDown 
                      className={`w-5 h-5 text-brand-text/40 transition-transform duration-300 ${openProductIndex === index ? 'rotate-180' : ''}`} 
                    />
                  </button>
                  
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: openProductIndex === index ? 'auto' : 0,
                      opacity: openProductIndex === index ? 1 : 0
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-0">
                      <p className="text-brand-text/70 text-sm leading-relaxed font-light border-t border-brand-text/5 pt-4">
                        {product.description}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Nosso Catalogo OMG! Section */}
          <motion.section 
            variants={itemVariants} 
            className="w-full px-6 py-12 bg-white rounded-t-[3rem] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] relative z-20 -mt-8"
          >
            <div className="flex flex-col items-center text-center">
              <h2 className="font-serif text-2xl text-brand-text mb-4 italic">
                {t.catalogTitle}
              </h2>
              
              <p className="text-brand-text/70 text-sm font-light mb-8 max-w-[280px] leading-relaxed">
                {t.catalogDesc}
              </p>

              <div className="grid grid-cols-2 gap-3 w-full mb-10">
                {CATALOG_IMAGES.map((img, index) => (
                  <div key={index} className="aspect-square rounded-2xl overflow-hidden shadow-sm">
                    <img 
                      src={img} 
                      alt={`Catálogo Oh My God item ${index + 1}`} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>

              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/c/12039172571"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#C59D8E] hover:bg-[#B97A66] text-white rounded-full py-3 px-6 flex items-center justify-center shadow-lg shadow-[#C59D8E]/30 transition-all duration-300"
              >
                <span className="font-medium text-sm tracking-widest uppercase">{t.btnCatalog}</span>
              </motion.a>
            </div>
          </motion.section>

          {/* FAQ Section */}
          <motion.section 
            variants={itemVariants} 
            className="w-full px-6 py-12 bg-[#E9E4DC] relative z-10 -mt-8 pt-16"
          >
            <h2 className="font-serif text-2xl text-brand-text text-center mb-8 italic">
              {t.faqTitle}
            </h2>

            <div className="space-y-4">
              {t.faqs.map((faq, index) => (
                <motion.div 
                  key={index}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-brand-text/5"
                  initial={false}
                >
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left group"
                  >
                    <span className="font-medium text-brand-text text-sm tracking-wide group-hover:text-brand-primary transition-colors pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown 
                      className={`w-5 h-5 min-w-[1.25rem] text-brand-text/40 transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180' : ''}`} 
                    />
                  </button>
                  
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: openFaqIndex === index ? 'auto' : 0,
                      opacity: openFaqIndex === index ? 1 : 0
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-0">
                      <p className="text-brand-text/70 text-sm leading-relaxed font-light border-t border-brand-text/5 pt-4 whitespace-pre-line">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Horario de Atendimento Section */}
          <motion.section 
            variants={itemVariants} 
            className="w-full px-6 py-12 bg-white rounded-t-[3rem] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] relative z-20 -mt-8"
          >
            <div className="flex flex-col items-center text-center">
              <h2 className="font-serif text-2xl text-brand-text mb-4 italic">
                {t.hoursTitle}
              </h2>
              
              <p className="text-brand-text/70 text-sm font-light mb-8 max-w-[280px] leading-relaxed">
                {t.hoursDesc}
              </p>

              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="http://wa.me/12039172571"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#C59D8E] hover:bg-[#B97A66] text-white rounded-full py-3 px-6 flex items-center justify-center shadow-lg shadow-[#C59D8E]/30 transition-all duration-300"
              >
                <span className="font-medium text-sm tracking-widest uppercase">{t.btnSchedule}</span>
              </motion.a>
            </div>
          </motion.section>

          {/* Google Reviews & Map Section */}
          <motion.section 
            variants={itemVariants} 
            className="w-full px-6 py-12 bg-[#E9E4DC] relative z-10 -mt-8 pt-16 pb-24"
          >
            <div className="flex flex-col items-center w-full">
              <h2 className="font-serif text-2xl text-brand-text text-center mb-8 italic">
                {t.locationTitle}
              </h2>

              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full max-w-xs bg-white hover:bg-gray-50 text-brand-text border border-brand-text/10 rounded-full py-3 px-6 flex items-center justify-center shadow-md shadow-black/5 transition-all duration-300 mb-10 group"
              >
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span className="font-medium text-sm tracking-wide uppercase text-gray-600 group-hover:text-gray-800">{t.btnReview}</span>
              </motion.a>

              <a 
                href="https://www.google.com/maps/search/?api=1&query=10+Stratton+Pl,+Danbury,+CT+06810" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full rounded-2xl overflow-hidden shadow-lg shadow-black/5 border-4 border-white block relative group cursor-pointer"
              >
                <div className="absolute inset-0 z-10 bg-transparent"></div>
                <iframe 
                  src="https://maps.google.com/maps?q=10+Stratton+Pl,+Danbury,+CT+06810&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%" 
                  height="300" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Location"
                  className="pointer-events-none"
                ></iframe>
              </a>
              <p className="mt-4 text-brand-text/70 text-xs font-medium uppercase tracking-wider">
                10 Stratton Pl, Danbury, CT 06810
              </p>
            </div>
          </motion.section>

          {/* Footer */}
          <footer className="w-full px-6 py-10 bg-[#675c46] text-center relative z-10 border-t border-white/5">
            <h3 className="font-serif text-xl text-[#E9E4DC] italic mb-2">
              {t.footerTitle}
            </h3>
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-white/50 mb-8">
              {t.footerSubtitle}
            </p>
            
            <div className="space-y-2 mb-8 text-white/70 text-xs font-light tracking-wide">
              <p>10 Stratton Pl, Danbury, CT 06810</p>
              <p>(203) 917-2571</p>
            </div>

            <div className="mb-8 text-white/60 text-[0.65rem] font-light tracking-widest uppercase">
              <p>{t.paymentTitle}</p>
              <p className="mt-2 text-white/80 font-medium">Venmo • Zelle • Afterpay • Klarna</p>
            </div>
            
            <p className="text-[0.6rem] text-white/30 font-light">
              © {new Date().getFullYear()} Oh My God! {t.rights}
            </p>
          </footer>
        </motion.div>

      </div>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5, y: 20 }}
        animate={{ 
          opacity: showFloatingBtn ? 1 : 0, 
          scale: showFloatingBtn ? 1 : 0.5,
          y: showFloatingBtn ? 0 : 20
        }}
        transition={{ duration: 0.3 }}
        className={`fixed bottom-6 right-6 z-50 bg-whatsapp hover:bg-whatsapp-dark text-white p-4 rounded-full shadow-2xl transition-colors ${showFloatingBtn ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-7 h-7" fill="currentColor" />
      </motion.a>
    </div>
  );
}
