"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Prisma",
  "Appwrite",
  "Git",
];

const work = [
  "Patient management system built with Next.js and Appwrite",
  "Learning platform with Stripe payment integration",
];

const ResumeSection = () => {
  return (
    <section id="about" className="bg-gray-950 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:pt-2"
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              About me
            </p>
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              I like building things that are simple, useful, and well made.
            </h2>
            <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
              I am currently studying BSc.CSIT and spending most of my time
              improving through real projects. My main interest is full-stack
              web development, especially interfaces that look clean and work
              smoothly on mobile.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="h-12 rounded-md bg-white px-6 font-semibold text-gray-950 hover:bg-blue-50"
                asChild
              >
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="min-w-0 rounded-md border border-white/10 bg-white/[0.03] p-5 sm:p-7 lg:p-8"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  What I work with
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-gray-800 bg-gray-900 px-3 py-1.5 text-sm text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white">
                  Recent work
                </h3>
                <div className="mt-4 space-y-3">
                  {work.map((item) => (
                    <p
                      key={item}
                      className="border-l border-blue-400/40 pl-4 text-sm leading-6 text-gray-400"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm leading-6 text-gray-400">
                I care about details: spacing, responsiveness, loading states,
                clear structure, and code that stays easy to work with after
                the first version is done.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
