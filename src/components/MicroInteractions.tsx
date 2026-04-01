import { motion, useMotionValue, useSpring, useTransform, useScroll, useInView, AnimatePresence } from "motion/react";
import React, { useEffect, useState, useRef } from "react";
import { Zap } from "lucide-react";

export const Parallax = ({ children, offset = 50, className = "" }: { children: React.ReactNode; offset?: number; className?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return <motion.div ref={ref} style={{ y }} className={className}>{children}</motion.div>;
};

export const MagneticButton = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      className={`relative group overflow-hidden rounded-full px-10 py-5 bg-ink text-paper font-bold tracking-tight transition-all duration-500 border border-gold/20 shadow-[0_20px_40px_rgba(0,0,0,0.4)] ${className}`}
    >
      {/* Inner Metallic Reflection */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-white/5 pointer-events-none" />
      
      {/* Subtle Gold Edge Highlight */}
      <div className="absolute inset-0 rounded-full border border-gold/10 pointer-events-none" />

      {/* Breathing Gold Glow (Behind) */}
      <motion.div
        className="absolute -inset-4 bg-gold/10 blur-2xl rounded-full -z-10"
        animate={{
          opacity: [0.2, 0.4, 0.2],
          scale: [0.9, 1.1, 0.9],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <span className="relative z-10 flex items-center gap-3 uppercase text-[10px] md:text-xs tracking-[0.3em] font-bold">
        {children}
      </span>

      {/* Passive Shine Sweep */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/20 to-transparent -translate-x-full"
        animate={{
          x: ["-100%", "200%"],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 3
        }}
      />

      {/* Hover/Active Pulse Effect */}
      <motion.div
        className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />
    </motion.button>
  );
};

export const Reveal = ({ 
  children, 
  delay = 0, 
  yOffset = 20,
  blur = false,
  key
}: { 
  children: React.ReactNode; 
  delay?: number; 
  yOffset?: number;
  blur?: boolean;
  key?: string | number;
}) => {
  return (
    <motion.div
      key={key}
      initial={{ 
        opacity: 0, 
        y: yOffset,
        filter: blur ? "blur(10px)" : "blur(0px)"
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0,
        filter: "blur(0px)"
      }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay, 
        ease: [0.21, 0.47, 0.32, 0.98] 
      }}
    >
      {children}
    </motion.div>
  );
};

export const CountUp = ({ end, duration = 2, prefix = "", suffix = "" }: { end: number; duration?: number; prefix?: string; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, isInView]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
};

export const LiveIndicator = () => (
  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit">
    <motion.div
      className="w-2 h-2 rounded-full bg-red-500"
      animate={{ opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    />
    <span className="text-[10px] uppercase tracking-widest font-semibold opacity-70">Ao Vivo</span>
  </div>
);

export const PremiumBackground = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -180]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-ink">
      {/* Deep Gradient Base */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-[#080808] to-ink" />

      {/* Technical Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: `linear-gradient(rgba(212,175,55,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.1) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} 
      />

      {/* Cinematic Soft Blobs with Parallax */}
      <motion.div
        style={{ y: y1 }}
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-[20%] -left-[15%] w-[80%] h-[80%] bg-gold/5 blur-[160px] rounded-full"
      />
      
      <motion.div
        style={{ y: y2 }}
        animate={{
          x: [0, -80, 0],
          y: [0, 100, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[15%] -right-[20%] w-[70%] h-[70%] bg-gold/3 blur-[140px] rounded-full"
      />

      <motion.div
        style={{ y: y3 }}
        animate={{
          x: [0, 60, 0],
          y: [0, -80, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-[20%] left-[20%] w-[60%] h-[60%] bg-gold/4 blur-[180px] rounded-full"
      />

      {/* Light Streaks (Reflections) */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`streak-${i}`}
          animate={{
            x: i % 2 === 0 ? ["-100%", "200%"] : ["200%", "-100%"],
            opacity: [0, 0.1, 0],
          }}
          transition={{
            duration: 15 + i * 5,
            repeat: Infinity,
            ease: "linear",
            delay: i * 3,
          }}
          className={`absolute w-full h-[1px] bg-gradient-to-r from-transparent via-gold/${i % 2 === 0 ? '20' : '10'} to-transparent`}
          style={{ 
            top: `${20 + i * 20}%`,
            transform: `rotate(${i % 2 === 0 ? -15 : 10}deg)`
          }}
        />
      ))}

      {/* Silk-like Soft Motion */}
      <motion.div
        animate={{
          opacity: [0.03, 0.07, 0.03],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.08),transparent_80%)]"
      />

      {/* Floating Particles (Refined Dust) */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: 0
            }}
            animate={{
              y: [null, "-=120px"],
              x: [null, i % 2 === 0 ? "+=20px" : "-=20px"],
              opacity: [0, 0.15, 0],
            }}
            transition={{
              duration: Math.random() * 25 + 25,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 20,
            }}
            className={`absolute w-[1px] h-[1px] ${i % 3 === 0 ? 'bg-gold/40' : 'bg-white/20'} rounded-full`}
          />
        ))}
      </div>

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Subtle Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(10,10,10,0.5)_100%)]" />
    </div>
  );
};

const TimeWheel = () => (
  <div className="absolute inset-0 pointer-events-none opacity-10 overflow-hidden">
    <motion.div 
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-gold/30 rounded-full"
    >
      {[...Array(60)].map((_, i) => (
        <div 
          key={i}
          className="absolute left-1/2 top-0 -translate-x-1/2 origin-[0_300px] text-[8px] font-mono text-gold"
          style={{ transform: `rotate(${i * 6}deg)` }}
        >
          {i.toString().padStart(2, '0')}
        </div>
      ))}
    </motion.div>
  </div>
);

const NumberDisplay = ({ value, label, isUrgent = false }: { value: number; label: string; isUrgent?: boolean }) => (
  <div className="flex flex-col items-center px-4 md:px-8">
    <div className="relative h-20 md:h-32 flex items-center justify-center">
      <motion.div
        key={`${label}-${value}`}
        initial={{ y: 20, opacity: 0, filter: "blur(10px)", scale: 0.9 }}
        animate={{ y: 0, opacity: 1, filter: "blur(0px)", scale: 1 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className={`text-5xl md:text-9xl font-bold viral tracking-wider ${isUrgent ? 'text-gold text-glow' : 'text-paper'}`}
      >
        {value.toString().padStart(2, '0')}
      </motion.div>
      
      {/* Pulse Glow - Triggered ONLY when this specific unit changes */}
      <motion.div
        key={`pulse-${label}-${value}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: [0, 1, 0], 
          scale: [0.8, 1.4, 0.8],
        }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-0 bg-gold/40 blur-[50px] rounded-full pointer-events-none"
      />
    </div>
    <span className={`mt-2 text-[10px] uppercase tracking-[0.3em] font-bold ${isUrgent ? 'text-gold/60' : 'opacity-30'}`}>
      {label}
    </span>
  </div>
);

export const Countdown = ({ targetHours = 23, targetMinutes = 0 }: { targetHours?: number; targetMinutes?: number }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: targetHours, minutes: targetMinutes, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setHours(targetDate.getHours() + targetHours);
    targetDate.setMinutes(targetDate.getMinutes() + targetMinutes);

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetHours, targetMinutes]);

  return (
    <div className="relative flex items-center justify-center">
      <TimeWheel />
      
      <div className="relative z-10 flex items-baseline">
        <NumberDisplay value={timeLeft.days} label="Dias" />
        <div className="text-2xl md:text-4xl font-light opacity-10 mb-10">:</div>
        <NumberDisplay value={timeLeft.hours} label="Horas" />
        <div className="text-2xl md:text-4xl font-light opacity-10 mb-10">:</div>
        <NumberDisplay value={timeLeft.minutes} label="Minutos" />
        <div className="text-2xl md:text-4xl font-light opacity-10 mb-10">:</div>
        <NumberDisplay value={timeLeft.seconds} label="Segundos" isUrgent />
      </div>
    </div>
  );
};

export const ViralButton = ({ 
  children, 
  onClick, 
  className = "",
  variant = "primary" 
}: { 
  children: React.ReactNode; 
  onClick?: () => void; 
  className?: string;
  variant?: "primary" | "outline";
}) => {
  return (
    <div className="relative group">
      {/* Outer Gold Glow Animation */}
      {variant === "primary" && (
        <motion.div
          animate={{
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -inset-1 bg-gold/30 blur-xl rounded-2xl z-0"
        />
      )}

      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98, y: 4 }}
        className={`
          relative z-10 px-8 py-4 rounded-2xl font-display font-bold uppercase tracking-widest text-sm
          transition-all duration-200 flex items-center justify-center gap-3 overflow-hidden
          ${variant === "primary" 
            ? "bg-[#121212] text-gold border-b-4 border-black shadow-[0_10px_30px_rgba(0,0,0,0.5)]" 
            : "bg-[#2a2a2a] text-gold border-b-4 border-black/50 shadow-[0_5px_15px_rgba(0,0,0,0.3)] hover:bg-[#333]"
          }
          ${className}
        `}
      >
        {/* 3D Top Highlight */}
        <div className="absolute inset-x-0 top-0 h-px bg-white/10 z-10" />

        {/* Internal Subtle Glow (Primary only) */}
        {variant === "primary" && (
          <motion.div 
            animate={{
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-gold/10 blur-xl"
          />
        )}

        <span className="relative z-20 flex items-center gap-3">
          {children}
        </span>
      </motion.button>
    </div>
  );
};

export const AnimatedLogo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Outer Rotating Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-xl border border-gold/30"
      />
      
      {/* Pulsing Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute inset-1 bg-gold/20 blur-md rounded-lg"
      />

      {/* Main Icon Container */}
      <motion.div 
        animate={{
          y: [0, -2, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative w-10 h-10 rounded-xl bg-gold flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.4)] overflow-hidden"
      >
        <Zap className="w-6 h-6 text-ink fill-current relative z-10" />
        
        {/* Periodic Shine Sweep */}
        <motion.div
          animate={{
            x: ["-100%", "200%"],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
            repeatDelay: 4
          }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -skew-x-12"
        />
      </motion.div>

      {/* Orbiting Particle */}
      <motion.div
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-gold rounded-full shadow-[0_0_10px_#D4AF37]" />
      </motion.div>
    </div>
  );
};

export const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-ink/90 backdrop-blur-md"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-12 overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gold" />
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-bold font-display uppercase tracking-widest text-gold">{title}</h3>
          <button onClick={onClose} className="text-paper/40 hover:text-paper transition-colors text-sm uppercase tracking-widest font-bold">Fechar</button>
        </div>
        <div className="text-paper/60 leading-relaxed max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
          {children}
        </div>
      </motion.div>
    </div>
  );
};
