"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Code2, Database, Palette, Smartphone, Globe, GitBranch, Layers, Zap } from "lucide-react"

export function About() {
  const tools = [
    {
      icon: Code2,
      title: "React & Next.js",
      description: "Framework principal pour applications modernes",
    },
    {
      icon: Database,
      title: "Base de Données",
      description: "MongoDB, PostgreSQL, Supabase",
    },
    {
      icon: Palette,
      title: "Design & UI",
      description: "Tailwind CSS, Framer Motion, Figma",
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Applications mobiles et desktop",
    },
    {
      icon: Globe,
      title: "APIs & Services",
      description: "REST, GraphQL, Vercel, Netlify",
    },
    {
      icon: GitBranch,
      title: "Outils de Dev",
      description: "Git, GitHub, VS Code, npm/yarn",
    },
    {
      icon: Layers,
      title: "Architecture",
      description: "TypeScript, Component Libraries",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Optimisation, SEO, Lighthouse",
    },
  ]

  return (
    <section id="a-propos" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            À <span className="text-purple-800 dark:text-purple-400">Propos de Moi</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Découvrez mon parcours, ma passion pour le développement et ce qui me motive au quotidien
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="prose prose-lg dark:prose-invert">
              <p className="text-lg leading-relaxed">
                Passionné par le développement web depuis plusieurs années, je me spécialise dans la création
                d'applications modernes et performantes. Mon expertise se concentre principalement sur l'écosystème
                React et Next.js, où je trouve l'équilibre parfait entre innovation technique et expérience utilisateur
                exceptionnelle.
              </p>

              <p className="text-lg leading-relaxed">
                Ce qui me distingue, c'est ma capacité à transformer des idées complexes en solutions digitales
                élégantes et intuitives. Je crois fermement que la technologie doit servir l'humain, et c'est cette
                philosophie qui guide chacun de mes projets.
              </p>

              <p className="text-lg leading-relaxed">
                Toujours en veille technologique, j'aime explorer les dernières tendances du développement web tout en
                maintenant un focus sur la qualité du code, les bonnes pratiques et l'accessibilité. Mon objectif est de
                créer des expériences web qui marquent positivement les utilisateurs.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-center mb-6">
              <span className="text-purple-800 dark:text-purple-400">Outils & Technologies</span>
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-purple-200 dark:border-purple-800 hover:shadow-lg transition-all duration-300 hover:scale-105">
                    <CardContent className="p-4 text-center">
                      <tool.icon className="h-8 w-8 text-purple-800 dark:text-purple-400 mx-auto mb-3" />
                      <h4 className="font-semibold mb-2 text-sm">{tool.title}</h4>
                      <p className="text-xs text-muted-foreground">{tool.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
