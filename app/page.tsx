"use client"
import { Hero } from "@/components/hero"
import { About } from "@/components/about" // Added About component import
import { Projects } from "@/components/projects"
import { Skills } from "@/components/skills"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <About /> {/* Added About section between Hero and Projects */}
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  )
}
