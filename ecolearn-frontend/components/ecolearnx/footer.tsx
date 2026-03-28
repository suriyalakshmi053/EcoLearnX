"use client"

import { Crown, Leaf, Heart, Github, Twitter, Linkedin, Mail } from "lucide-react"

const footerLinks = [
  {
    title: "Platform",
    links: ["Dashboard", "Learning Modules", "Leaderboard", "Challenges"],
  },
  {
    title: "Community",
    links: ["Discord", "Forum", "Events", "Blog"],
  },
  {
    title: "Resources",
    links: ["Documentation", "API", "Help Center", "Contact"],
  },
]

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "#", label: "Email" },
]

export function Footer() {
  return (
    <footer className="relative py-20 border-t border-purple-500/20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <Crown className="w-4 h-4 text-amber-400 absolute -top-1 -right-1" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
                EcoLearnX
              </span>
            </div>
            <p className="text-foreground/60 mb-6 max-w-sm leading-relaxed">
              Transforming environmental education through gamification. Learn, act, earn, and
              sustain for a better tomorrow.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-xl glass-card border border-purple-500/20 flex items-center justify-center text-foreground/60 hover:text-purple-400 hover:border-purple-500/40 transition-all"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-foreground mb-4">{group.title}</h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-foreground/60 hover:text-purple-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Inspirational Quote */}
        <div className="text-center mb-12">
          <div className="inline-block p-8 rounded-2xl glass-card border border-purple-500/20">
            <p className="text-xl sm:text-2xl font-medium bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
              {'"'}We don&apos;t just teach sustainability — we make students live it.{'"'}
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-500/20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-foreground/60">
              © {new Date().getFullYear()} EcoLearnX. All rights reserved.
            </p>
            <p className="text-sm text-foreground/60 flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> for the planet
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm text-foreground/60 hover:text-purple-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-foreground/60 hover:text-purple-400 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
