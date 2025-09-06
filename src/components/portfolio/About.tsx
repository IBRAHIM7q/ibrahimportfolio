'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Code2, 
  Palette, 
  Smartphone, 
  Globe, 
  Zap, 
  Target,
  Award,
  Users
} from 'lucide-react'

const skills = [
  { name: "Frontend Development", icon: Code2, level: 95 },
  { name: "UI/UX Design", icon: Palette, level: 85 },
  { name: "Mobile Development", icon: Smartphone, level: 80 },
  { name: "Backend Development", icon: Globe, level: 75 },
  { name: "Performance Optimization", icon: Zap, level: 90 },
  { name: "Project Management", icon: Target, level: 85 }
]

const highlights = [
  {
    icon: Award,
    title: "5+ Years Experience",
    description: "Building modern web applications with cutting-edge technologies"
  },
  {
    icon: Users,
    title: "50+ Happy Clients",
    description: "Delivered successful projects for startups and established businesses"
  },
  {
    icon: Target,
    title: "100+ Projects",
    description: "Completed projects ranging from small websites to complex web applications"
  }
]

const technologies = [
  "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Node.js",
  "Python", "Django", "PostgreSQL", "MongoDB", "AWS", "Docker",
  "Tailwind CSS", "Framer Motion", "GSAP", "Figma", "Adobe XD"
]

export default function About() {
  return (
    <section id="about" className="py-20">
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
            About Me
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Passionate Developer & Designer
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            I create digital experiences that combine beautiful design with powerful functionality, 
            always focusing on user experience and performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Bio Section */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-8 h-full">
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold mb-4">My Story</h3>
                  <div className="space-y-4 text-muted-foreground">
                    <p className="leading-relaxed">
                      Hello! I'm IBRAHIM, a passionate full-stack developer and UI/UX designer with over 5 years of experience 
                      in creating digital solutions that make a difference. My journey started with a curiosity about 
                      how websites work, and it has evolved into a career dedicated to crafting exceptional web experiences.
                    </p>
                    <p className="leading-relaxed">
                      I specialize in modern JavaScript frameworks, with a strong focus on React, Next.js, and TypeScript. 
                      My approach combines technical expertise with a keen eye for design, ensuring that every project 
                      is not only functional but also visually appealing and user-friendly.
                    </p>
                    <p className="leading-relaxed">
                      When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
                      or sharing my knowledge through technical writing and mentoring. I believe in continuous learning 
                      and staying up-to-date with the latest industry trends.
                    </p>
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-lg font-semibold mb-3">Technologies I Work With</h4>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((tech, index) => (
                      <motion.div
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <Badge
                          variant="secondary"
                          className="hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
                        >
                          {tech}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills & Highlights */}
          <div className="space-y-8">
            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="p-6">
                <CardContent className="space-y-6">
                  <h3 className="text-xl font-semibold">Core Skills</h3>
                  <div className="space-y-4">
                    {skills.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        className="space-y-2"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <skill.icon className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium">{skill.name}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <motion.div
                            className="bg-primary h-2 rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.1 + 0.2 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="p-6">
                <CardContent className="space-y-4">
                  <h3 className="text-xl font-semibold">Key Highlights</h3>
                  <div className="space-y-4">
                    {highlights.map((highlight, index) => (
                      <motion.div
                        key={highlight.title}
                        className="flex items-start space-x-3"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                      >
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <highlight.icon className="w-5 h-5 text-primary" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm">{highlight.title}</h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {highlight.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}