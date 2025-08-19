"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "Application d'Anniversaire",
    description:
      "Application interactive pour planifier et personnaliser des événements d'anniversaire avec une interface intuitive et des fonctionnalités de personnalisation avancées.",
    image: "/img-anniv.png",
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/arcadDV/projet-anniversaire",
    demo: "https://projet-anniversaire.vercel.app/",
  },
  {
    title: "Gestionnaire de Tâches",
    description:
      "Outil simple et ergonomique pour créer, organiser et suivre les tâches quotidiennes avec un système de priorités et des rappels intelligents.",
    image: "/gtion-tache.png",
    technologies: ["React", "TypeScript", "Context API", "Local Storage"],
    github: "https://github.com/arcadDV/arcad-portfolio",
    demo: "https://taskmaster-9a4n-flpg9lo65-arcad-f5bf27db.vercel.app/",
  },
  {
  title: "Gestion des Déchets",
  description:
    "Plateforme pour signaler les zones non ramassées et sensibiliser à la propreté urbaine avec géolocalisation et système de notifications.",
  image: "/gestion-de-dechets.png",
  technologies: ["Next.js", "API REST", "Geolocation", "PWA"],
  github: "https://github.com/arcadDV/waste-management-app",
  demo: "https://https://gestion-des-dechets-ap-bay.vercel.app//", // <-- URL de production stable
}

]

export function Projects() {
  return (
    <section id="projets" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mes <span className="text-purple-800 dark:text-purple-400">Projets</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez une sélection de mes réalisations récentes, alliant créativité et expertise technique
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-purple-50 dark:hover:bg-purple-950/20">
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={500}
                    height={300}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    priority={index === 0} // 👈 priorité seulement sur la première image
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-purple-800 dark:group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">{project.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    {/* Bouton GitHub cliquable */}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </Button>
                    </a>

                    {/* Bouton Demo cliquable */}
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button size="sm" className="w-full bg-purple-800 hover:bg-purple-700">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Demo
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
