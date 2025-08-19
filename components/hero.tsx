"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById("projets")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="accueil" className="min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Partie gauche : Nom + titre + boutons */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Nom en grand */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-7xl font-extrabold text-foreground tracking-tight"
            >
              BIBOROU BIKALA Arcad
            </motion.h1>

            {/* Développeur Front-End plus petit */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-2xl md:text-3xl font-medium text-purple-800 dark:text-purple-400 mt-2"
            >
              Développeur Front-End
            </motion.h2>

            {/* Phrase d'accroche */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              Transformons vos idées en expériences numériques exceptionnelles avec Next.js et React
            </motion.p>

            {/* Boutons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button onClick={scrollToProjects} size="lg" className="bg-purple-800 hover:bg-purple-700 text-white">
                Découvrez mes projets
                <ArrowDown className="ml-2 h-4 w-4" />
              </Button>

              <div className="flex gap-2">
                <Button variant="outline" size="lg">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </Button>
                <Button variant="outline" size="lg">
                  <Linkedin className="mr-2 h-4 w-4" />
                  LinkedIn
                </Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Partie droite : Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-800 to-purple-400 opacity-20 blur-xl"
              />
              <Image
                src="/profil.jpg"
                alt="Photo du développeur"
                width={400}
                height={400}
                className="relative rounded-full border-4 border-purple-800/20 dark:border-purple-400/20"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
