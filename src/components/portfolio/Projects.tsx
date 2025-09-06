'use client'

import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { Button } from '@/components/ui/button'

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A modern e-commerce platform built with Next.js, featuring real-time inventory management, secure payment processing, and responsive design.",
    year: 2024,
    tags: ["Next.js", "TypeScript", "Stripe", "Tailwind CSS", "Prisma"],
    imageUrl: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800&h=400&fit=crop",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com"
  },
  {
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
    year: 2024,
    tags: ["React", "Node.js", "Socket.io", "MongoDB", "Express"],
    imageUrl: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=400&fit=crop",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com"
  },
  {
    title: "Weather Dashboard",
    description: "A beautiful weather dashboard with interactive maps, detailed forecasts, and location-based weather alerts.",
    year: 2023,
    tags: ["Vue.js", "Chart.js", "Weather API", "CSS3", "JavaScript"],
    imageUrl: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=400&fit=crop",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com"
  },
  {
    title: "Social Media Analytics",
    description: "A comprehensive analytics platform for social media managers with real-time data visualization and reporting tools.",
    year: 2023,
    tags: ["Python", "Django", "D3.js", "PostgreSQL", "Docker"],
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com"
  },
  {
    title: "Portfolio Website",
    description: "A sleek and modern portfolio website showcasing web development projects with smooth animations and responsive design.",
    year: 2023,
    tags: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    imageUrl: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=400&fit=crop",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com"
  },
  {
    title: "Fitness Tracker",
    description: "A mobile-first fitness tracking application with workout planning, progress monitoring, and social features.",
    year: 2022,
    tags: ["React Native", "Firebase", "Redux", "Expo"],
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com"
  }
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="text-sm font-medium text-primary px-4 py-2 bg-primary/10 rounded-full inline-block mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            My Work
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of my recent work showcasing modern web development, 
            innovative design, and cutting-edge technology.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              year={project.year}
              tags={project.tags}
              imageUrl={project.imageUrl}
              liveUrl={project.liveUrl}
              githubUrl={project.githubUrl}
              index={index}
            />
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button
            variant="outline"
            size="lg"
            className="px-8 py-3"
            onClick={() => window.open('https://github.com', '_blank')}
          >
            View All Projects on GitHub
          </Button>
        </motion.div>
      </div>
    </section>
  )
}