import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Large animated gradient orbs */}
      <motion.div
        className="absolute -top-64 -left-64 w-[600px] h-[600px] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, rgba(147, 51, 234, 0.15) 50%, transparent 100%)',
        }}
        animate={{
          y: scrollY * 0.3,
          x: mousePosition.x * 0.5,
          scale: [1, 1.1, 1],
        }}
        transition={{
          y: { type: 'spring', stiffness: 30, damping: 20 },
          x: { type: 'spring', stiffness: 30, damping: 20 },
          scale: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
      
      <motion.div
        className="absolute top-1/4 -right-64 w-[700px] h-[700px] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(147, 51, 234, 0.25) 0%, rgba(236, 72, 153, 0.15) 50%, transparent 100%)',
        }}
        animate={{
          y: scrollY * -0.2,
          x: -mousePosition.x * 0.3,
          scale: [1, 1.15, 1],
        }}
        transition={{
          y: { type: 'spring', stiffness: 30, damping: 20 },
          x: { type: 'spring', stiffness: 30, damping: 20 },
          scale: { duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 },
        }}
      />
      
      <motion.div
        className="absolute bottom-0 left-1/3 w-[550px] h-[550px] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.25) 0%, rgba(59, 130, 246, 0.15) 50%, transparent 100%)',
        }}
        animate={{
          y: scrollY * 0.25,
          x: mousePosition.y * 0.4,
          scale: [1, 1.2, 1],
        }}
        transition={{
          y: { type: 'spring', stiffness: 30, damping: 20 },
          x: { type: 'spring', stiffness: 30, damping: 20 },
          scale: { duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 },
        }}
      />

      {/* Animated mesh gradient overlay */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(at 20% 30%, rgba(59, 130, 246, 0.2) 0px, transparent 50%),
              radial-gradient(at 80% 20%, rgba(147, 51, 234, 0.2) 0px, transparent 50%),
              radial-gradient(at 50% 80%, rgba(236, 72, 153, 0.15) 0px, transparent 50%),
              radial-gradient(at 90% 70%, rgba(6, 182, 212, 0.2) 0px, transparent 50%)
            `,
          }}
        />
      </div>
      
      {/* Subtle grid pattern */}
      <motion.div
        className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
        animate={{
          y: scrollY * -0.05,
        }}
      />
      
      {/* Floating particles with varied sizes and colors */}
      {[...Array(25)].map((_, i) => {
        const size = 2 + Math.random() * 4;
        const colors = [
          'bg-blue-500/40',
          'bg-purple-500/40',
          'bg-pink-500/40',
          'bg-cyan-500/40',
        ];
        const color = colors[i % colors.length];
        
        return (
          <motion.div
            key={i}
            className={`absolute ${color} dark:opacity-50 rounded-full blur-sm`}
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40 - Math.random() * 60, 0],
              x: [0, -20 + Math.random() * 40, 0],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.5 + Math.random(), 1],
            }}
            transition={{
              duration: 4 + Math.random() * 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 3,
            }}
          />
        );
      })}
      
      {/* Animated wave lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10 dark:opacity-5">
        <motion.path
          d="M0,100 Q250,50 500,100 T1000,100 T1500,100 T2000,100"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          className="text-primary-500"
          animate={{
            d: [
              "M0,100 Q250,50 500,100 T1000,100 T1500,100 T2000,100",
              "M0,100 Q250,150 500,100 T1000,100 T1500,100 T2000,100",
              "M0,100 Q250,50 500,100 T1000,100 T1500,100 T2000,100",
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.path
          d="M0,300 Q250,250 500,300 T1000,300 T1500,300 T2000,300"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          className="text-secondary-500"
          animate={{
            d: [
              "M0,300 Q250,250 500,300 T1000,300 T1500,300 T2000,300",
              "M0,300 Q250,350 500,300 T1000,300 T1500,300 T2000,300",
              "M0,300 Q250,250 500,300 T1000,300 T1500,300 T2000,300",
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </svg>
    </div>
  );
};

export default AnimatedBackground;
