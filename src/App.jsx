import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Menu, X, MapPin, BedDouble, Bath, Square, BellRing, FileSignature, TrendingUp, ArrowDown, Quote, ArrowLeft } from 'lucide-react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';

const propertiesData = [
  {
    id: 1, name: "بنتهاوس السحاب", location: "داون تاون دبي", price: "١٢,٥٠٠,٠٠٠ ريال",
    beds: "٤", baths: "٥", area: "٤٥٠ م²", badge: "حصري",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "بنتهاوس فائق الفخامة في قلب دبي، يوفر إطلالات بانورامية على أفق المدينة ومرافق عالمية المستوى لعيش حياة استثنائية من الرقي والراحة."
  },
  {
    id: 2, name: "قصر العليا المنيع", location: "حي العليا، الرياض", price: "٢٥,٠٠٠,٠٠٠ ريال",
    beds: "٦", baths: "٨", area: "١٢٠٠ م²", badge: "تحفة معمارية",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "قصر استثنائي يتميز بتصميم كلاسيكي معاصر، صمم بدقة متناهية ليجمع بين التراث والفخامة العصرية بمساحات شاسعة في أرقى أحياء الرياض."
  },
  {
    id: 3, name: "فيلا الريفيرا", location: "جزيرة السعديات، أبوظبي", price: "١٨,٠٠٠,٠٠٠ ريال",
    beds: "٥", baths: "٦", area: "٨٥٠ م²", badge: "إطلالة بحرية",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "فيلا ساحرة تطل مباشرة على مياه الخليج العربي الصافية، وتتميز بشاطئ خاص وتصميم مستوحى من الريفيرا لخلق إحساس دائم بالعطلة."
  },
  {
    id: 4, name: "برج النخبة", location: "اللؤلؤة، الدوحة", price: "٩,٠٠٠,٠٠٠ ريال",
    beds: "٣", baths: "٤", area: "٣٥٠ م²", badge: "تصميم عصري",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "شقة سكنية متطورة في برج حصري يوفر خصوصية تامة وإطلالات ساحرة على المرسى وأفق المدينة الخلاب."
  },
  {
    id: 5, name: "قصر الدرعية", location: "الدرعية، الرياض", price: "٣٥,٠٠٠,٠٠٠ ريال",
    beds: "٨", baths: "١٠", area: "٢٥٠٠ م²", badge: "تراثي فاخر",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "قصر يجمع بين عراقة التصميم النجدي والفخامة الحديثة، مع حدائق غناء ومرافق ترفيهية خاصة تليق بصفوة المجتمع."
  },
  {
    id: 6, name: "فيلا المرجان", location: "نخلة جميرا، دبي", price: "٢٢,٠٠٠,٠٠٠ ريال",
    beds: "٥", baths: "٧", area: "١٠٠٠ م²", badge: "واجهة شاطئية",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "معيار جديد للمعيشة الفاخرة على شواطئ النخلة، تمتاز ببركة سباحة لا متناهية ووصول مباشر ومغلق للشاطئ الرملي الأبيض."
  }
];

// --- SVGs for Socials ---
const InstagramIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>);
const LinkedinIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>);
const TwitterIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>);

// --- Custom Cursor ---
const Cursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 200 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };
    
    const handleMouseOver = (e) => {
      if (['A', 'BUTTON', 'INPUT', 'SELECT'].includes(e.target.tagName) || e.target.closest('a') || e.target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Outer Ring */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-gold-accent pointer-events-none z-[9999] mix-blend-difference hidden md:block"
        style={{ x: cursorXSpring, y: cursorYSpring }}
        animate={{ scale: isHovering ? 1.5 : 1, opacity: isHovering ? 0 : 0.8 }}
      />
      {/* Inner Dot */}
      <motion.div 
        className="fixed top-0 left-0 w-2 h-2 bg-gold-accent rounded-full pointer-events-none z-[10000] hidden md:block"
        style={{ x: cursorX, y: cursorY, translateX: '12px', translateY: '12px' }}
        animate={{ scale: isHovering ? 4 : 1, mixBlendMode: isHovering ? 'difference' : 'normal' }}
      />
    </>
  );
};

// --- Animations Sets ---
const revealText = {
  hidden: { y: "150%", opacity: 0, rotateZ: 5 },
  visible: (i) => ({
    y: 0, opacity: 1, rotateZ: 0,
    transition: { ease: [0.16, 1, 0.3, 1], duration: 1.2, delay: i * 0.08 }
  })
};

const maskImage = {
  hidden: { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)', scale: 1.1 },
  visible: { 
    clipPath: 'polygon(0% 0, 100% 0, 100% 100%, 0% 100%)', scale: 1,
    transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } 
  }
};

// --- Animated Counter ---
const AnimatedNumber = ({ value, label }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef();
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''), 10);
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const end = numericValue;
          if (start === end) return;
          let totalMilSecDur = 2000;
          let incrementTime = (totalMilSecDur / end) * 0.5;
          
          let timer = setInterval(() => {
            start += 1;
            setCount(start);
            if (start === end) clearInterval(timer);
          }, incrementTime > 0 ? incrementTime : 10);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (nodeRef.current) observer.observe(nodeRef.current);
    return () => observer.disconnect();
  }, [numericValue]);

  // Convert English numbers to Arabic string manually if needed, but since requirement says "Cormorant itlaic" we use standard numerals visually
  return (
    <div ref={nodeRef} className="flex flex-col items-center justify-center p-6 group">
      <div className="font-cormorant italic text-5xl md:text-6xl text-gold-accent mb-3 tracking-tighter group-hover:scale-110 transition-transform duration-500">
        {count}{suffix}
      </div>
      <div className="font-naskh text-muted-text text-sm uppercase tracking-widest">{label}</div>
    </div>
  );
};

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled ? 'glass py-4 border-b border-white/5' : 'bg-transparent py-8'}`}
    >
      <div className="container mx-auto px-6 md:px-16 flex justify-between items-center">
        <a href="/#home" className="font-naskh font-bold text-3xl md:text-4xl text-gold-accent tracking-wider relative group">
          ديوان
          <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-gold-accent transition-all duration-500 group-hover:w-full"></span>
        </a>

        <div className="hidden md:flex items-center gap-12 text-cream-text font-sans-arabic text-sm tracking-wide">
          <a href="/#home" className="hover:text-gold-accent transition-colors relative group overflow-hidden">
            الرئيسية
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-accent transform translate-x-full transition-transform duration-300 group-hover:translate-x-0"></span>
          </a>
          <a href="/#projects" className="hover:text-gold-accent transition-colors relative group overflow-hidden">
            المشاريع
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-accent transform translate-x-full transition-transform duration-300 group-hover:translate-x-0"></span>
          </a>
          <a href="/#about" className="hover:text-gold-accent transition-colors relative group overflow-hidden">
            عن الشركة
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-accent transform translate-x-full transition-transform duration-300 group-hover:translate-x-0"></span>
          </a>
        </div>

        <div className="hidden md:block">
          <a href="/#contact" className="relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-sans-arabic text-sm text-gold-accent border border-gold-accent/40 rounded-sm group hover:border-gold-accent/80 transition-all duration-300">
            <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-gold-accent rounded-full group-hover:w-56 group-hover:h-56"></span>
            <span className="relative group-hover:text-bg-primary font-bold">احجز استشارة</span>
          </a>
        </div>

        <button className="md:hidden text-gold-accent z-50" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X size={32} /> : <Menu size={32} strokeWidth={1.5} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div 
            initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-bg-primary/95 backdrop-blur-xl z-40 flex flex-col justify-center items-center"
          >
            <div className="flex flex-col items-center gap-10 font-naskh text-3xl">
              <a href="/#home" onClick={() => setMobileMenu(false)} className="text-cream-text hover:text-gold-accent hover:scale-110 transition-all">الرئيسية</a>
              <a href="/#projects" onClick={() => setMobileMenu(false)} className="text-cream-text hover:text-gold-accent hover:scale-110 transition-all">المشاريع</a>
              <a href="/#about" onClick={() => setMobileMenu(false)} className="text-cream-text hover:text-gold-accent hover:scale-110 transition-all">عن الشركة</a>
              <a href="/#contact" onClick={() => setMobileMenu(false)} className="text-gold-accent mt-8 border-b-2 border-gold-accent pb-2 hover:px-8 transition-all">التواصل</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  const words = "اكتشف العقارات التي تُعبِّر عن مكانتك".split(" ");

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-bg-primary">
      {/* Background Image Parallax */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Luxury Architecture" 
          className="w-full h-[120%] object-cover object-center filter brightness-[0.3] contrast-125 sepia-[0.2]"
        />
        {/* Glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-accent/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 text-center px-4 max-w-6xl mx-auto mt-24">
        <motion.div 
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, ease: "easeInOut" }}
          className="w-16 md:w-32 h-[1px] bg-gold-accent mx-auto mb-10 origin-center"
        ></motion.div>
        
        <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-naskh font-bold text-cream-text mb-8 leading-snug lg:leading-tight overflow-hidden pb-4">
          {words.map((word, i) => (
            <motion.span 
              custom={i} variants={revealText} initial="hidden" animate="visible" 
              className="inline-block mr-3 text-shadow-gold" key={i}
            >
              {word}
            </motion.span>
          ))}
        </h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1 }}
          className="text-xl md:text-2xl font-sans-arabic text-muted-text mb-12 tracking-wide font-light"
        >
          مشاريع حصرية في <span className="text-light-gold">الرياض</span>، <span className="text-light-gold">دبي</span>، و<span className="text-light-gold">أبوظبي</span>
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 1.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a href="/#projects" className="group relative w-full sm:w-auto px-10 py-4 bg-gold-accent text-bg-primary font-sans-arabic font-bold text-lg overflow-hidden flex items-center justify-center gap-3">
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></span>
            <span className="relative">تصفح الكتالوج</span>
            <ArrowLeft className="relative transition-transform duration-300 group-hover:-translate-x-2" size={20} />
          </a>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-8 text-gold-accent hidden md:flex items-center gap-4 rotate-90 origin-left"
      >
        <span className="font-cormorant italic text-sm tracking-[0.3em] uppercase">Scroll Down</span>
        <div className="w-16 h-[1px] bg-gold-accent relative overflow-hidden">
          <motion.div 
            animate={{ x: ["-100%", "100%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
};

const StatsBar = () => {
  return (
    <section className="bg-bg-secondary w-full py-16 border-y border-white/5 relative z-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-x-reverse divide-white/5">
          <AnimatedNumber value="200+" label="مشروع منجز" />
          <AnimatedNumber value="15" label="سنة من التميّز" />
          <AnimatedNumber value="98٪" label="رضا النخبة" />
          <AnimatedNumber value="12" label="عاصمة وحاضرة" />
        </div>
      </div>
    </section>
  );
};

/* Magnetic Hover Property Card */
const PropertyCard = ({ prop, idx }) => {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX(-y / 20);
    setRotateY(x / 20);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
      variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: idx * 0.2 } }}}
      onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className="group"
    >
      <motion.div 
        animate={{ rotateX, rotateY }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="bg-card-bg overflow-hidden border border-border-subtle h-full transform-style-preserve-3d shadow-gold-heavy"
      >
        <div className="relative h-80 overflow-hidden">
          <div className="absolute inset-0 bg-bg-primary/20 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
          <img src={prop.img} alt={prop.name} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110 filter saturate-50 group-hover:saturate-100" />
          
          <div className="absolute top-6 right-6 z-20 glass px-4 py-1.5 text-gold-accent font-naskh text-sm tracking-wide">
            {prop.badge}
          </div>
        </div>

        <div className="p-8 transform-style-preserve-3d relative">
          <div className="absolute top-0 right-10 w-12 h-[1px] bg-gold-accent/30 -translate-y-1/2"></div>
          
          <h3 className="font-naskh text-3xl text-cream-text mb-3 tracking-wide">{prop.name}</h3>
          
          <div className="flex items-center text-muted-text font-sans-arabic mb-6">
            <MapPin size={16} className="text-gold-accent ml-2" />
            <span className="text-sm tracking-wide">{prop.location}</span>
          </div>
          
          <div className="font-cormorant italic text-gold-accent text-3xl mb-8 font-semibold">
            {prop.price}
          </div>
          
          <div className="flex justify-between items-center text-muted-text font-sans-arabic text-sm border-t border-border-subtle pt-6">
            <div className="flex items-center flex-col gap-2"><BedDouble size={20} strokeWidth={1} className="text-light-gold"/> {prop.beds} أجنحة</div>
            <div className="flex items-center flex-col gap-2"><Bath size={20} strokeWidth={1} className="text-light-gold"/> {prop.baths} حمامات</div>
            <div className="flex items-center flex-col gap-2"><Square size={20} strokeWidth={1} className="text-light-gold"/> {prop.area}</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const FeaturedProperties = () => {
  return (
    <section id="projects" className="py-32 bg-bg-primary relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={{ hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0, transition: { duration: 1 } }}}>
            <span className="font-cormorant italic text-gold-accent text-xl uppercase tracking-[0.2em] block mb-4">Collection</span>
            <h2 className="text-4xl md:text-6xl font-naskh text-cream-text">المشاريع الاستثنائية</h2>
          </motion.div>
          <motion.a 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            href="/#projects" className="flex items-center gap-3 text-light-gold font-sans-arabic hover:text-white transition-colors group pb-2 border-b border-light-gold/30 hover:border-white"
          >
            <span>اسحب للتصفح</span>
            <ArrowLeft size={16} className="transform transition-transform group-hover:-translate-x-2" />
          </motion.a>
        </div>

        <div className="flex gap-8 overflow-x-auto snap-x snap-mandatory pb-12 style-hide-scrollbar items-stretch">
          {propertiesData.map((prop, idx) => (
            <div key={prop.id} className="min-w-[85vw] md:min-w-[400px] lg:min-w-[450px] snap-center shrink-0 h-auto self-stretch flex">
              <Link to={`/property/${prop.id}`} className="block h-full w-full">
                <PropertyCard prop={prop} idx={idx} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const featuresList = [
    {
      title: "خدمة كونسيرج خاصة",
      desc: "نلبي احتياجاتك الاستثنائية على مدار الساعة، بدءاً من إدارة الممتلكات وحتى تنسيق متطلبات انتقالك لضمان تجربة فارهة خالية من العناء.",
      icon: <BellRing size={40} className="text-bg-primary" />,
      img: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "إتمام قانوني رفيع المستوى",
      desc: "فريق مستشارينا القانوني يختصر مسافات الإجراءات ويضمن لصفقاتك السرية التامة والدقة المتناهية لحماية إرثك.",
      icon: <FileSignature size={40} className="text-bg-primary" />,
      img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "محافظ استثمارية سيادية",
      desc: "نضع بين يديك فرصاً استثمارية خارج السوق العام (Off-Market)، بانتقاء يضمن عوائد تحافظ على استدامة الثروة نموها.",
      icon: <TrendingUp size={40} className="text-bg-primary" />,
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    }
  ];

  return (
    <section id="about" className="py-32 bg-bg-secondary relative overflow-hidden text-cream-text">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-border-subtle/5 blur-3xl pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once:true }} variants={{ hidden:{opacity:0}, visible:{opacity:1, transition:{duration:1}} }} className="text-center mb-24">
          <span className="font-cormorant italic text-gold-accent text-xl uppercase tracking-[0.2em] block mb-4">The Standard</span>
          <h2 className="text-4xl md:text-5xl font-naskh">معايير ديوان الراقية</h2>
        </motion.div>

        {featuresList.map((feat, idx) => {
          const rowClass = idx % 2 !== 0 
            ? "flex flex-col md:flex-row-reverse items-center gap-12 md:gap-16 mb-24 md:mb-32 last:mb-0" 
            : "flex flex-col md:flex-row items-center gap-12 md:gap-16 mb-24 md:mb-32 last:mb-0";

          return (
            <div key={idx} className={rowClass}>
              {/* Image Side */}
              <div className="w-full md:w-1/2 relative h-[400px] md:h-[500px] overflow-hidden group">
                <div className="absolute inset-0 bg-gold-accent/20 translate-x-4 -translate-y-4"></div>
                
                <motion.div 
                  initial={{ opacity: 0, scale: 1.1 }} 
                  whileInView={{ opacity: 1, scale: 1 }} 
                  viewport={{ once: true, margin: "-50px" }} 
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img src={feat.img} alt={feat.title} className="w-full h-full object-cover filter contrast-125 saturate-50" />
                </motion.div>
                
                {/* Reveal Overlay */}
                <motion.div
                  initial={{ width: "100%" }}
                  whileInView={{ width: "0%" }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute top-0 right-0 h-full bg-bg-secondary z-10"
                ></motion.div>
              </div>
              
              {/* Text Side */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true, margin: "-50px" }} 
                transition={{ duration: 1, delay: 0.3 }}
                className="w-full md:w-1/2 space-y-6 md:space-y-8"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gold-accent flex items-center justify-center rounded-none shadow-gold-glow">
                  {feat.icon}
                </div>
                <h3 className="text-3xl md:text-4xl font-naskh">{feat.title}</h3>
                <p className="text-muted-text font-sans-arabic text-lg md:text-xl leading-relaxed font-light">
                  {feat.desc}
                </p>
                <div className="pt-4 md:pt-6">
                  <a href="#contact" className="inline-flex items-center gap-2 text-gold-accent hover:text-white transition-colors font-sans-arabic uppercase tracking-wider text-sm">
                    اكتشف المزيد <ArrowLeft size={16} />
                  </a>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="relative min-h-[800px] flex overflow-hidden bg-bg-primary">
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Luxury Architecture Contact" className="w-full h-full object-cover brightness-[0.2] saturate-0" />
      </div>

      <div className="container mx-auto px-6 md:px-12 flex relative z-10 my-auto items-center justify-center lg:justify-start py-24">
        <motion.div 
          initial={{ opacity: 0, x: 50, backdropFilter: "blur(0px)" }} whileInView={{ opacity: 1, x: 0, backdropFilter: "blur(24px)" }} viewport={{ once: true }} transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full lg:w-[500px] bg-bg-primary/70 border border-white/10 p-10 md:p-14 shadow-2xl"
        >
          <div className="mb-10 text-center lg:text-right">
            <Quote size={32} className="text-gold-accent mx-auto lg:mx-0 mb-6 opacity-50" />
            <h2 className="text-4xl font-naskh text-cream-text mb-4">الخطوة الأولى نحو الفخامة</h2>
            <p className="text-muted-text font-sans-arabic text-lg font-light tracking-wide">السرية والرقي هما مبدأنا. اترك تفاصيلك وسيقوم المستشار المخصص بالتواصل معك.</p>
          </div>
          
          <form className="space-y-8 font-sans-arabic">
            <div className="relative group">
              <input type="text" required className="w-full bg-transparent border-b border-border-subtle py-3 text-cream-text focus:outline-none focus:border-gold-accent transition-colors peer placeholder-transparent" placeholder="الاسم الكامل" id="name" />
              <label htmlFor="name" className="absolute right-0 top-3 text-muted-text transition-all peer-focus:-top-4 peer-focus:text-gold-accent peer-focus:text-xs peer-valid:-top-4 peer-valid:text-xs">الاسم المستعار أو الكامل</label>
            </div>
            
            <div className="relative group">
              <input type="tel" dir="ltr" required className="w-full bg-transparent border-b border-border-subtle py-3 text-cream-text focus:outline-none focus:border-gold-accent transition-colors peer placeholder-transparent text-right" placeholder="+966" id="phone" />
              <label htmlFor="phone" className="absolute right-0 top-3 text-muted-text transition-all peer-focus:-top-4 peer-focus:text-gold-accent peer-focus:text-xs peer-valid:-top-4 peer-valid:text-xs">رقم الاتصال المفضل</label>
            </div>
            
            <button type="button" className="w-full bg-gold-accent text-bg-primary py-4 font-bold text-lg hover:bg-white hover:text-black transition-all duration-500 mt-4 tracking-widest flex justify-center items-center gap-3">
              طلب تواصل خاص
              <ArrowLeft size={20} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-bg-primary pt-24 pb-10 border-t border-white/5 font-sans-arabic relative overflow-hidden">
      <div className="absolute opacity-[0.03] text-[20rem] font-cormorant italic leading-none whitespace-nowrap top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none text-white z-0">
        DIWAN
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 border-b border-white/10 pb-16 mb-10">
          <div className="col-span-1 md:col-span-2 text-center md:text-right">
            <div className="font-naskh font-bold text-5xl text-gold-accent mb-6">ديوان</div>
            <p className="text-muted-text text-lg max-w-md mx-auto md:mx-0 font-light leading-relaxed">
              ليس مجرد وسيط عقاري، بل صانع إرث وبوابة للصفوة لامتلاك ما يعكس مكانتهم وتفوقهم في أهم حواضر العالم.
            </p>
          </div>
          
          <div className="text-center md:text-right">
            <h4 className="text-cream-text text-lg mb-6 tracking-wider font-semibold">بوابتك</h4>
            <ul className="space-y-4 text-muted-text text-md font-light">
              <li><a href="#projects" className="hover:text-gold-accent hover:mr-2 transition-all">مجموعة المشاريع</a></li>
              <li><a href="#about" className="hover:text-gold-accent hover:mr-2 transition-all">عن الكيان</a></li>
              <li><a href="#" className="hover:text-gold-accent hover:mr-2 transition-all">السياسة والخصوصية</a></li>
            </ul>
          </div>

          <div className="text-center md:text-right">
            <h4 className="text-cream-text text-lg mb-6 tracking-wider font-semibold">المقر والتواصل</h4>
            <ul className="space-y-4 text-muted-text text-md font-light mb-8">
              <li>الرياض الحي المالي (KAFD)</li>
              <li dir="ltr" className="text-center md:text-right font-cormorant text-xl tracking-wider">+966 50 000 0000</li>
              <li dir="ltr" className="text-center md:text-right font-cormorant text-xl tracking-wider">vip@diwan.co</li>
            </ul>
            <div className="flex justify-center md:justify-start gap-6">
              <a href="#" className="text-gold-accent hover:text-white transition-colors hover:scale-110"><InstagramIcon /></a>
              <a href="#" className="text-gold-accent hover:text-white transition-colors hover:scale-110"><LinkedinIcon /></a>
              <a href="#" className="text-gold-accent hover:text-white transition-colors hover:scale-110"><TwitterIcon /></a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-muted-text text-sm font-light uppercase tracking-widest font-cormorant italic">
          <p>© 2026 DIWAN REAL ESTATE. ALL RIGHTS RESERVED.</p>
          <p className="mt-4 md:mt-0">DESIGNED FOR THE ELITE</p>
        </div>
      </div>
    </footer>
  );
};

const PropertyDetails = () => {
  const { id } = useParams();
  const prop = propertiesData.find(p => p.id === parseInt(id));

  // scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!prop) return <div className="min-h-screen flex items-center justify-center text-cream-text font-naskh text-3xl">لم يتم العثور على المشروع</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="pt-40 pb-20 min-h-screen relative z-10 bg-bg-primary">
      <div className="container mx-auto px-6 md:px-12">
        <Link to="/" className="inline-flex items-center gap-2 text-gold-accent hover:text-white transition-colors mb-10 font-sans-arabic text-lg tracking-wide group">
          <ArrowLeft size={20} className="rotate-180 transform group-hover:-translate-x-2 transition-transform" /> العودة للرئيسية
        </Link>
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-24">
          {/* Image */}
          <div className="w-full lg:w-3/5 h-[50vh] lg:h-[75vh] relative overflow-hidden group shadow-gold-heavy">
            <div className="absolute inset-0 bg-bg-primary/10 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
            <img src={prop.img} alt={prop.name} className="w-full h-full object-cover filter saturate-50 group-hover:saturate-100 transition-transform duration-[1.5s]" />
            <div className="absolute top-6 right-6 z-20 glass px-6 py-2 text-gold-accent font-naskh text-lg tracking-wideset border border-gold-accent/30 shadow-lg">
              {prop.badge}
            </div>
            
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/80 to-transparent z-10 pointer-events-none"></div>
          </div>
          
          {/* Content */}
          <div className="w-full lg:w-2/5 flex flex-col justify-center">
            <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-4xl md:text-6xl font-naskh text-cream-text mb-6">
              {prop.name}
            </motion.h1>
            
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="flex items-center text-muted-text font-sans-arabic text-xl mb-10">
              <MapPin size={24} className="text-gold-accent ml-3" />
              <span>{prop.location}</span>
            </motion.div>
            
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="font-cormorant italic text-gold-accent text-5xl font-semibold border-y border-white/10 py-10 mb-10">
              {prop.price}
            </motion.div>
            
            <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="text-muted-text font-sans-arabic text-xl leading-relaxed font-light mb-12">
              {prop.description}
            </motion.p>
            
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }} className="grid grid-cols-3 gap-4 lg:gap-6 mb-12">
              <div className="p-6 border border-border-subtle bg-card-bg flex flex-col items-center justify-center gap-4 group hover:border-gold-accent/50 transition-colors shadow-lg">
                <BedDouble size={36} strokeWidth={1} className="text-light-gold group-hover:scale-110 transition-transform"/> 
                <span className="text-sm font-sans-arabic text-muted-text">{prop.beds} أجنحة</span>
              </div>
              <div className="p-6 border border-border-subtle bg-card-bg flex flex-col items-center justify-center gap-4 group hover:border-gold-accent/50 transition-colors shadow-lg">
                <Bath size={36} strokeWidth={1} className="text-light-gold group-hover:scale-110 transition-transform"/> 
                <span className="text-sm font-sans-arabic text-muted-text">{prop.baths} حمامات</span>
              </div>
              <div className="p-6 border border-border-subtle bg-card-bg flex flex-col items-center justify-center gap-4 group hover:border-gold-accent/50 transition-colors shadow-lg">
                <Square size={36} strokeWidth={1} className="text-light-gold group-hover:scale-110 transition-transform"/> 
                <span className="text-sm font-sans-arabic text-muted-text">{prop.area}</span>
              </div>
            </motion.div>
            
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }}>
              <a href="/#contact" className="w-full bg-gold-accent text-bg-primary py-5 font-bold text-xl hover:bg-white hover:text-black transition-all duration-500 tracking-widest flex justify-center items-center gap-4 shadow-gold-glow">
                احجز استشارة لهذا العقار
                <ArrowLeft size={24} className="hover:-translate-x-2 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Home = () => {
  return (
    <main className="relative z-10">
      <Hero />
      <StatsBar />
      <FeaturedProperties />
      <Features />
      <Contact />
    </main>
  );
};

export default function App() {
  return (
    <Router>
      <div className="bg-bg-primary min-h-screen text-cream-text font-sans-arabic w-full relative">
        <div className="fixed inset-0 pointer-events-none bg-noise z-0"></div>
        <Cursor />
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}
