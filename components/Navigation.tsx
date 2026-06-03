"use client";

import { useState, useEffect, useRef } from "react";
import { Mail, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  activeSection: string;
}

const Navigation = ({ activeSection }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "about", label: "Overview" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Clear any existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      
      // Show navbar when near the top
      if (currentScrollY < 50) {
        setIsHidden(false);
        return;
      }

      // Determine scroll direction
      if (currentScrollY > lastScrollY + 10) {
        // Scrolling down
        setIsHidden(true);
      } else if (currentScrollY < lastScrollY - 10) {
        // Scrolling up
        setIsHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 transition-transform duration-500 ease-out ${
        isHidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className={`mx-auto max-w-6xl rounded-xl px-6 py-3 transition-all duration-500 ${
          isMobileMenuOpen
            ? "bg-gray-900/98 backdrop-blur-lg shadow-2xl shadow-black/40"
            : "bg-gray-900/40 backdrop-blur-md hover:bg-gray-900/50"
        }`}
      >
        <div className="flex items-center justify-between">
          <a
            href="mailto:surajsilwal3210@gmail.com"
            className="flex min-w-0 items-center gap-3 text-gray-200 transition-all duration-300 hover:text-blue-300"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:shadow-blue-500/40">
              SS
            </span>
            <span className="hidden text-sm font-semibold sm:inline">
              Suraj Silwal
            </span>
          </a>

          <div className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  activeSection === item.id
                    ? "bg-blue-500/30 text-blue-200 border border-blue-400/30 shadow-lg shadow-blue-500/10"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="mailto:suraj.silwal.dev@gmail.com"
              className="hidden h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 px-4 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/40 hover:scale-105 lg:flex"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
            <Button
              variant="ghost"
              size="sm"
              className="h-10 w-10 p-0 text-white transition-all duration-300 hover:bg-white/10 md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="animate-in fade-in slide-in-from-top-2 mt-4 grid gap-2 md:hidden">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition-all duration-300 ${
                  activeSection === item.id
                    ? "bg-blue-500/30 text-blue-200 border border-blue-400/30"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
