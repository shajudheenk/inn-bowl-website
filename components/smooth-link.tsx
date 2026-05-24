"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import type { ReactNode, MouseEvent } from "react"

interface SmoothLinkProps {
  href: string
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function SmoothLink({ href, children, className, onClick }: SmoothLinkProps) {
  const router = useRouter()
  const pathname = usePathname()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // If it's a hash link on the same page, let browser handle smooth scroll
    if (href.startsWith("#")) {
      return
    }

    // For external links, let them open normally
    if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return
    }

    e.preventDefault()

    // Call onClick callback if provided (e.g., to close mobile menu)
    if (onClick) {
      onClick()
    }

    // If navigating to the same page, smooth scroll to top
    if (pathname === href) {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }

    // For different pages, scroll to top first then navigate
    window.scrollTo({ top: 0, behavior: "smooth" })

    // Small delay to allow scroll animation to start, then navigate
    setTimeout(() => {
      router.push(href)
    }, 100)
  }

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  )
}
