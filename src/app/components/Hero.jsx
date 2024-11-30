'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const Hero = () => {
  const canvasRef = useRef(null);
  const [scrollY, setScrollY] = useState(0);

  const turingQuotes = [
    {
      text: "We can only see a short distance ahead, but we can see plenty there that needs to be done.",
      year: "1950"
    },
    {
      text: "A computer would deserve to be called intelligent if it could deceive a human into believing that it was human.",
      year: "1950"
    },
    {
      text: `The original question, "Can machines think?" I believe to be too meaningless to deserve discussion.`,
      year: "1952"
    },
    {
      text: "Sometimes it is the people no one imagines anything of who do the things that no one can imagine.",
      year: "1954"
    },
  ];

  // Handle parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let nodes = [];

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight * 0.8;
    };
    resize();
    window.addEventListener('resize', resize);

    // Node class
    class Node {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = 4;
        this.attention = Math.random();
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 128, 37, ${this.attention})`;
        ctx.fill();
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off walls
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
    }

    // Initialize nodes
    for (let i = 0; i < 50; i++) {
      nodes.push(new Node(
        Math.random() * canvas.width,
        Math.random() * canvas.height
      ));
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw nodes
      nodes.forEach(node => {
        node.update();
        node.draw();
      });

      // Draw connections
      nodes.forEach((node1, i) => {
        nodes.slice(i + 1).forEach(node2 => {
          const distance = Math.hypot(node1.x - node2.x, node1.y - node2.y);
          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(node1.x, node1.y);
            ctx.lineTo(node2.x, node2.y);
            ctx.strokeStyle = `rgba(245, 128, 37, ${0.2 * (1 - distance / 100)})`;
            ctx.stroke();
          }
        });
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
      />

      {/* Alan Turing Image with Parallax */}
      <div 
        className="absolute inset-0 z-0 opacity-20 dark:opacity-50"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10 dark:from-transparent dark:via-transparent dark:to-transparent" />
        <Image
          src="/alanturing.jpg"
          alt="Alan Turing"
          fill
          className="object-cover object-center scale-110"
          priority
          quality={100}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 
          className="text-7xl font-bold mb-8 text-white dark:text-gray-900 opacity-0 translate-y-4
            animate-[fadeInUp_0.8s_ease-out_forwards]"
        >
          AI@Princeton
        </h1>

        <p 
          className="text-2xl text-gray-300 dark:text-gray-700 max-w-2xl mx-auto leading-relaxed mb-12
            opacity-0 translate-y-4 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]"
        >
          Advancing artificial intelligence research and education at Princeton University
        </p>

        {/* Turing Quote with Portrait */}
        <div
          className="max-w-3xl mx-auto bg-black/30 dark:bg-white/30 backdrop-blur-sm rounded-xl p-8 mb-12
            opacity-0 translate-y-4 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards]"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-48 h-48 shrink-0">
              <Image
                src="/alan-turing.jpg"
                alt="Alan Turing Portrait"
                fill
                className="object-cover rounded-lg shadow-xl"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent dark:from-white/50 dark:to-transparent rounded-lg" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-lg text-gray-300 dark:text-gray-700 italic mb-4">
                {turingQuotes[0].text.replace(/"/g, '&quot;')}
              </p>
              <p className="text-princeton-orange">- Alan Turing, {turingQuotes[0].year}</p>
              <p className="text-sm text-gray-400 dark:text-gray-600 mt-2">
                Father of Computer Science and Artificial Intelligence
              </p>
            </div>
          </div>
        </div>

        <div
          className="opacity-0 translate-y-4 animate-[fadeInUp_0.8s_ease-out_0.6s_forwards]"
        >
          <a 
            href="/join"
            className="inline-block px-8 py-4 bg-princeton-orange text-white dark:text-gray-900 rounded-full 
              hover:bg-princeton-orange-dark transition-all transform hover:scale-105
              shadow-[0_0_20px_rgba(245,128,37,0.3)]"
          >
            Join Our Community →
          </a>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent dark:from-white dark:to-transparent z-20" />
    </div>
  );
};

export default Hero;