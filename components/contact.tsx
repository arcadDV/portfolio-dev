"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Linkedin, Mail, Send, Phone, FileText } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "Message envoyé !",
      description: "Je vous répondrai dans les plus brefs délais.",
    })

    setFormData({ name: "", email: "", message: "" })
    setIsSubmitting(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Entrons en <span className="text-purple-800 dark:text-purple-400">Contact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Vous avez un projet en tête ? Discutons de la façon dont nous pouvons collaborer
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-purple-800 dark:text-purple-400" />
                  Envoyez-moi un message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      name="name"
                      placeholder="Votre nom"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="border-purple-200 focus:border-purple-800"
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Votre email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="border-purple-200 focus:border-purple-800"
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Votre message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="border-purple-200 focus:border-purple-800"
                    />
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full bg-purple-800 hover:bg-purple-700">
                    {isSubmitting ? (
                      "Envoi en cours..."
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Envoyer
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-xl font-semibold mb-4">Informations de contact</h3>
              <div className="space-y-4">
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-4 rounded-lg border hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-colors"
                >
                  <Phone className="h-6 w-6 text-purple-800 dark:text-purple-400" />
                  <div>
                    <div className="font-medium">Téléphone</div>
                    <div className="text-sm text-muted-foreground">077381914</div>
                  </div>
                </motion.div>

                <motion.a
                  href="/cv-arcad-biborou.pdf"
                  download
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-4 rounded-lg border hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-colors"
                >
                  <FileText className="h-6 w-6 text-purple-800 dark:text-purple-400" />
                  <div>
                    <div className="font-medium">Télécharger mon CV</div>
                    <div className="text-sm text-muted-foreground">Avec liens GitHub et projets</div>
                  </div>
                </motion.a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Retrouvez-moi aussi sur</h3>
              <div className="space-y-4">
                <motion.a
                  href="https://github.com/arcadDV/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-4 rounded-lg border hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-colors"
                >
                  <Github className="h-6 w-6 text-purple-800 dark:text-purple-400" />
                  <div>
                    <div className="font-medium">GitHub</div>
                    <div className="text-sm text-muted-foreground">Consultez mes projets</div>
                  </div>
                </motion.a>

                <motion.a
                  href="https://linkedin.com/in/votre-profil"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-4 rounded-lg border hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-colors"
                >
                  <Linkedin className="h-6 w-6 text-purple-800 dark:text-purple-400" />
                  <div>
                    <div className="font-medium">LinkedIn</div>
                    <div className="text-sm text-muted-foreground">Connectons-nous professionnellement</div>
                  </div>
                </motion.a>
              </div>
            </div>

            <div className="p-6 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20">
              <h4 className="font-semibold mb-2 text-purple-800 dark:text-purple-400">
                Disponible pour de nouveaux projets
              </h4>
              <p className="text-sm text-muted-foreground">
                Je suis actuellement ouvert aux opportunités freelance et aux collaborations sur des projets innovants.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
