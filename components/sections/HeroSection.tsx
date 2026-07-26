"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-gray-950 pt-20"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(3,7,18,1)_0%,rgba(15,23,42,0.96)_48%,rgba(8,47,73,0.65)_100%)]" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 -right-40 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-950 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-8">
            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0 }}
              className="space-y-2"
            >
              <h2 className="text-lg font-semibold text-gray-400">{"Hi, I'm"}</h2>
              <h1 className="text-5xl font-bold text-white sm:text-6xl lg:text-7xl">
                Suraj Silwal
              </h1>
            </motion.div>

            {/* Role Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-200">
                <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                Available for Work
              </div>
              <p className="text-xl font-semibold text-white flex items-center gap-2">
                <span>📍</span> Hetauda, Nepal
              </p>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-baseline gap-2 text-lg">
                <span className="text-gray-300">Passionate</span>
                <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  Full Stack Web Developer
                </span>
                <span className="text-gray-300">specializing in</span>
              </div>
              <p className="max-w-xl text-lg leading-relaxed text-gray-300">
                Next.js and React, focused on building modern, scalable web applications with clean architecture and exceptional user experiences using TypeScript and Tailwind CSS.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-4 sm:flex-row sm:items-center pt-4"
            >
              <Button
                size="lg"
                onClick={() => scrollToSection("projects")}
                className="h-12 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 px-8 font-semibold text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
              >
                View My Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-lg border-gray-600 bg-gray-900/50 px-8 font-semibold text-white hover:bg-gray-800 hover:border-gray-500 transition-all duration-300"
                asChild
              >
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex items-center gap-4 pt-4 border-t border-gray-800"
            >
              <div className="flex gap-3">
                {[
                  {
                    href: "https://github.com/surajsilwal2",
                    icon: <Github className="h-5 w-5" />,
                    label: "GitHub",
                  },
                  {
                    href: "https://www.linkedin.com/in/surajsilwal2/",
                    icon: <Linkedin className="h-5 w-5" />,
                    label: "LinkedIn",
                  },
                  {
                    href: "mailto:suraj.silwal.dev@gmail.com",
                    icon: <Mail className="h-5 w-5" />,
                    label: "Email",
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-600 bg-gray-900/50 text-gray-300 transition-all duration-300 hover:bg-blue-600/20 hover:border-blue-500 hover:text-blue-300"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center lg:justify-end pt-0"
          >
            <div className="relative w-full max-w-xs">
              {/* Animated gradient background */}
              <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-blue-600/30 via-cyan-600/20 to-blue-600/30 blur-3xl animate-pulse" />
              
              {/* Image container */}
              <div className="relative overflow-hidden rounded-full border border-blue-500/30 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 p-1 shadow-2xl shadow-blue-500/30 backdrop-blur-xl">
                <div className="relative aspect-square overflow-hidden rounded-full bg-gradient-to-b from-gray-800 to-gray-950">
                  <Image
                    src="/profile.png"
                    alt="Suraj Silwal - Full Stack Developer"
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 400px, 500px"
                    className="object-cover"
                  />
                  {/* Overlay gradient - subtle */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/50 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
