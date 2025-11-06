"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <main className="relative min-h-screen">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950/20 to-black"></div>
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.15), transparent 40%)`,
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6"
      >
        <div className="max-w-7xl mx-auto glass-effect rounded-2xl px-8 py-4 flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-3xl md:text-4xl font-display font-bold text-gradient"
          >
            K
          </motion.div>
          <div className="hidden md:flex items-center gap-8">
            {["Experience", "Collection", "Exclusives", "Contact"].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.5 }}
                whileHover={{ scale: 1.1 }}
                className="text-white/80 hover:text-white text-sm font-medium tracking-wider uppercase"
              >
                {item}
              </motion.a>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-gradient-to-r from-primary-500 to-gold-500 rounded-full text-sm font-medium hover:shadow-2xl hover:shadow-primary-500/50 transition-all"
          >
            Join Elite
          </motion.button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 pt-32">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isLoaded ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-display font-bold mb-6 glow-text"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="text-gradient">Luxury</span>
              <br />
              <span className="text-white">Redefined</span>
            </motion.h1>
          </motion.div>

          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={isLoaded ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Experience the pinnacle of sophistication. Where timeless elegance meets
            cutting-edge innovation. ✨
          </motion.p>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={isLoaded ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(139, 92, 246, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 bg-gradient-to-r from-primary-500 to-purple-600 rounded-full text-lg font-semibold hover:from-primary-600 hover:to-purple-700 shadow-2xl shadow-primary-500/30"
            >
              Explore Collection 🌟
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 glass-effect rounded-full text-lg font-semibold hover:bg-white/10"
            >
              Watch Film 🎬
            </motion.button>
          </motion.div>

          {/* Floating Elements */}
          <div className="relative mt-24 h-96">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-32 h-32 glass-effect rounded-3xl premium-shadow"
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.1, 1],
                  y: [0, -30, 0],
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
                style={{
                  left: `${15 + i * 15}%`,
                  top: `${i % 2 === 0 ? "20%" : "60%"}`,
                }}
              >
                <div className="w-full h-full flex items-center justify-center text-4xl">
                  {["💎", "👑", "⚡", "🌟", "✨", "🔥"][i]}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="experience" className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">
              <span className="text-gradient">The Experience</span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Immerse yourself in a world of unparalleled excellence 🌍
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "Precision Crafted",
                description: "Every detail meticulously designed to perfection",
              },
              {
                icon: "⚡",
                title: "Lightning Fast",
                description: "Uncompromising performance at every interaction",
              },
              {
                icon: "🌐",
                title: "Globally Accessible",
                description: "Seamless experience across all devices worldwide",
              },
              {
                icon: "🔒",
                title: "Ultra Secure",
                description: "Enterprise-grade security protecting your elegance",
              },
              {
                icon: "🎨",
                title: "Artistic Design",
                description: "Where aesthetics meet functionality flawlessly",
              },
              {
                icon: "♾️",
                title: "Infinite Possibilities",
                description: "Limitless customization for your unique vision",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass-effect rounded-3xl p-8 premium-shadow hover:shadow-primary-500/40 cursor-pointer"
              >
                <div className="text-6xl mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-display font-bold mb-4 text-gradient">
                  {feature.title}
                </h3>
                <p className="text-white/70 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Showcase */}
      <section id="collection" className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">
              <span className="text-gradient">Elite Collection</span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Curated masterpieces for the discerning connoisseur 👑
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Diamond Series",
                subtitle: "Pure Brilliance",
                gradient: "from-blue-500 to-cyan-500",
              },
              {
                title: "Gold Edition",
                subtitle: "Timeless Luxury",
                gradient: "from-yellow-500 to-orange-500",
              },
              {
                title: "Platinum Elite",
                subtitle: "Ultimate Prestige",
                gradient: "from-gray-400 to-gray-600",
              },
              {
                title: "Royal Crown",
                subtitle: "Supreme Excellence",
                gradient: "from-purple-500 to-pink-500",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="relative h-96 rounded-3xl overflow-hidden cursor-pointer group"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>
                <div className="absolute inset-0 glass-effect flex flex-col items-center justify-center p-8">
                  <motion.h3
                    className="text-4xl md:text-5xl font-display font-bold mb-4 text-white"
                    whileHover={{ scale: 1.1 }}
                  >
                    {item.title}
                  </motion.h3>
                  <p className="text-xl text-white/90">{item.subtitle}</p>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="mt-8 px-8 py-3 bg-white/20 backdrop-blur-xl rounded-full font-semibold hover:bg-white/30 transition-all"
                  >
                    Discover More →
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="glass-effect rounded-3xl p-12 md:p-20 premium-shadow">
            <div className="grid md:grid-cols-4 gap-12 text-center">
              {[
                { number: "100K+", label: "Elite Members", icon: "👥" },
                { number: "50+", label: "Countries", icon: "🌍" },
                { number: "99.9%", label: "Satisfaction", icon: "⭐" },
                { number: "24/7", label: "Concierge", icon: "💼" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="text-5xl mb-4">{stat.icon}</div>
                  <div className="text-5xl md:text-6xl font-display font-bold text-gradient mb-2">
                    {stat.number}
                  </div>
                  <div className="text-white/70 text-lg">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">
              <span className="text-gradient">Join the Elite</span>
            </h2>
            <p className="text-xl text-white/70 mb-12 leading-relaxed">
              Become part of an exclusive circle. Limited memberships available. 🎯
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-16 py-5 bg-gradient-to-r from-primary-500 via-purple-500 to-gold-500 rounded-full text-xl font-bold shadow-2xl hover:shadow-primary-500/50 animate-gradient-x"
            >
              Request Invitation ✨
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-3xl font-display font-bold text-gradient">K</div>
            <div className="flex gap-8">
              {["Privacy", "Terms", "Careers"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-white/60 hover:text-white text-sm uppercase tracking-wider"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="flex gap-6">
              {["💎", "🌟", "✨"].map((emoji, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  className="text-2xl cursor-pointer"
                >
                  {emoji}
                </motion.div>
              ))}
            </div>
          </div>
          <div className="text-center mt-8 text-white/40 text-sm">
            © 2025 K. Luxury Redefined. All Rights Reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
