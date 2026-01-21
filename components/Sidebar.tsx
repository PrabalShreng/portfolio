"use client";

import { useEffect, useState } from "react";

type Section = {
  id: string;
  label: string;
};

export default function Sidebar({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(section.id);
          }
        },
        { threshold: 0.4 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [sections]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-950 text-white flex flex-col items-center py-8 border-r border-white/10">
      
      {/* Profile */}
      <div className="flex flex-col items-center gap-3 mb-10">
        <div className="w-28 h-28 rounded-full bg-gray-700"></div>
        <h2 className="font-semibold text-lg">Simone Olivia</h2>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-3 w-full px-6">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollTo(section.id)}
            className={`text-left px-4 py-2 rounded-lg transition
              ${
                active === section.id
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-400/30"
                  : "text-gray-300 hover:bg-white/5"
              }`}
          >
            {section.label}
          </button>
        ))}
      </nav>

      {/* Social icons (optional) */}
      <div className="mt-auto flex gap-4 text-gray-400">
        <span>🌐</span>
        <span>🐦</span>
        <span>📁</span>
      </div>
    </aside>
  );
}