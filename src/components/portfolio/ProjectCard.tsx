'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ExternalLink } from 'lucide-react'
import Image from 'next/image'

interface ProjectCardProps {
  title: string
  description: string
  year: number
  tags: string[]
  imageUrl: string
  liveUrl?: string
  githubUrl?: string
  index: number
}

export default function ProjectCard({
  title,
  description,
  year,
  tags,
  imageUrl,
  liveUrl,
  githubUrl,
  index,
}: ProjectCardProps) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-xl bg-card border hover:shadow-2xl transition-all duration-500 cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ 
        y: -15,
        transition: { duration: 0.3 }
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        
        const rotateX = (y - centerY) / 25
        const rotateY = (centerX - x) / 25
        
        e.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)'
      }}
    >
      {/* Image Container */}
      <div className="relative h-48 md:h-56 overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
        
        {/* Floating Action Buttons */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center space-x-4 opacity-0 group-hover:opacity-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {liveUrl && (
            <motion.div
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Button
                size="sm"
                variant="secondary"
                asChild
                className="bg-background/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl"
              >
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live</span>
                </a>
              </Button>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <motion.h3
              className="text-xl font-semibold mb-1 group-hover:text-primary transition-colors"
              whileHover={{ x: 5 }}
            >
              {title}
            </motion.h3>
            <motion.p
              className="text-sm text-muted-foreground"
              whileHover={{ x: 3 }}
            >
              {year}
            </motion.p>
          </div>
        </div>

        <motion.p
          className="text-muted-foreground mb-4 leading-relaxed"
          whileHover={{ y: -2 }}
        >
          {description}
        </motion.p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, tagIndex) => (
            <motion.div
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + tagIndex * 0.05 }}
              whileHover={{ 
                scale: 1.1,
                y: -2,
                transition: { duration: 0.2 }
              }}
            >
              <Badge
                variant="secondary"
                className="text-xs px-2 py-1 bg-primary/10 text-primary hover:bg-primary/20 transition-all duration-200 cursor-pointer"
              >
                {tag}
              </Badge>
            </motion.div>
          ))}
        </div>

        {/* Mobile Actions */}
        <div className="flex space-x-2 md:hidden">
          {liveUrl && (
            <Button
              size="sm"
              variant="outline"
              asChild
              className="flex-1"
            >
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live</span>
              </a>
            </Button>
          )}
        </div>
      </div>

      {/* Hover Effect Border */}
      <motion.div
        className="absolute inset-0 rounded-xl border-2 border-primary opacity-0 group-hover:opacity-100 pointer-events-none"
        transition={{ duration: 0.3 }}
      />
      
      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 pointer-events-none blur-xl"
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  )
}