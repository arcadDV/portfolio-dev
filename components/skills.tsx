"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

export function Skills() {
  return (
    <section id="competences" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mes <span className="text-purple-800 dark:text-purple-400">Compétences</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Un ensemble de technologies modernes pour créer des expériences web exceptionnelles
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">Développement Front-End :</strong> Je maîtrise les technologies
                  fondamentales du web moderne, notamment HTML5 et CSS3 pour la structure et le style, JavaScript ES6+
                  pour l'interactivité, et TypeScript pour un développement plus robuste et maintenable. Mon expertise
                  s'étend aux frameworks React.js et Next.js, me permettant de créer des applications web performantes
                  et évolutives.
                </p>

                <p>
                  <strong className="text-foreground">Styling et Design :</strong> J'utilise Tailwind CSS comme
                  framework principal pour un développement rapide et cohérent, tout en ayant une solide expérience avec
                  Bootstrap. Je privilégie le responsive design pour garantir une expérience utilisateur optimale sur
                  tous les appareils, et j'intègre des animations fluides avec Framer Motion pour enrichir l'interface
                  utilisateur.
                </p>

                <p>
                  <strong className="text-foreground">Outils et Méthodologies :</strong> Ma pratique du développement
                  s'appuie sur Git et GitHub pour le versioning et la collaboration. Je porte une attention particulière
                  à l'optimisation des performances, à l'implémentation des bonnes pratiques SEO, et à l'intégration
                  d'APIs REST. Mon workflow inclut l'utilisation de Figma pour le prototypage et la collaboration avec
                  les équipes design.
                </p>

                <p>
                  <strong className="text-foreground">Écosystème React :</strong> J'ai une expertise approfondie des
                  React Hooks, de la Context API pour la gestion d'état, et des patterns modernes de développement
                  React. Je déploie régulièrement mes projets sur Vercel et Netlify, en optimisant les configurations
                  pour des performances maximales en production.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
