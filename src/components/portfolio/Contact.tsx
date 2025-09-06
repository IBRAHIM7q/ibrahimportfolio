'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Mail, Send, MessageCircle } from 'lucide-react'

export default function Contact() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="contact" className="py-20 bg-muted/30">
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
            Get In Touch
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. 
            Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-8 h-full">
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Contact Information</h3>
                    <p className="text-sm text-muted-foreground">
                      Get in touch with me
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <motion.a
                    href="mailto:ibrahim@example.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 rounded-lg border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                          <Mail className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm mb-1">Email</h4>
                        <p className="text-primary font-medium text-sm mb-1">
                          ibrahim@example.com
                        </p>
                        <p className="text-xs text-muted-foreground">
                          For general inquiries and collaboration opportunities
                        </p>
                      </div>
                    </div>
                  </motion.a>
                </div>

                {/* Quick Actions */}
                <div className="pt-6 border-t">
                  <h4 className="font-semibold text-sm mb-4">Quick Actions</h4>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      variant="default"
                      className="flex-1"
                      onClick={() => window.open('mailto:ibrahim@example.com', '_blank')}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Email
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Availability */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="p-8">
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Available for Work</h4>
                    <p className="text-sm text-muted-foreground">
                      Currently accepting new projects and collaborations
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  I'm currently available for freelance projects, full-time positions, 
                  and consulting opportunities. Let's discuss how we can work together 
                  to bring your ideas to life!
                </p>
                <Button
                  variant="default"
                  className="w-full"
                  onClick={() => window.open('mailto:ibrahim@example.com', '_blank')}
                >
                  Start a Conversation
                </Button>
              </CardContent>
            </Card>

            {/* Mouse Animation Demo */}
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="space-y-4">
                <h3 className="text-xl font-semibold">Interactive Elements</h3>
                <p className="text-sm text-muted-foreground">
                  Hover over the elements below to see interactive animations
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    className="p-4 bg-background/50 rounded-lg cursor-pointer text-center"
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: "rgba(139, 92, 246, 0.1)",
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-2xl mb-2">🚀</div>
                    <p className="text-xs">Hover me!</p>
                  </motion.div>
                  <motion.div
                    className="p-4 bg-background/50 rounded-lg cursor-pointer text-center"
                    whileHover={{ 
                      rotate: 10,
                      backgroundColor: "rgba(139, 92, 246, 0.1)",
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-2xl mb-2">✨</div>
                    <p className="text-xs">And me!</p>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}