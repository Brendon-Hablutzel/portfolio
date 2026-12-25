import { useEffect, useState } from 'react'
import { fullName, socials } from '../data'
import useScrollPosition from '../hooks/useScrollPosition'
import ThemeToggle from './ThemeToggle'

const PAGES = [
  { name: 'Projects', path: '/projects' },
  { name: 'Experience', path: '/experience' },
]

const Header = () => {
  const scrollPositionY = useScrollPosition()

  // the current path and saved theme only exist in the browser
  const [currentPath, setCurrentPath] = useState<string>()
  useEffect(() => {
    setCurrentPath(window.location.pathname.replace(/\/$/, ''))
  }, [])
  const mounted = currentPath !== undefined

  const links = PAGES.map((page) => (
    <a
      key={page.path}
      href={page.path}
      aria-current={currentPath === page.path ? 'page' : undefined}
      className="text-sm text-gray-500 transition-colors duration-150 hover:text-gray-900 aria-[current=page]:text-gray-900 aria-[current=page]:font-medium"
    >
      {page.name}
    </a>
  ))

  return (
    <div
      className={`sticky top-0 z-20 p-2 px-4 flex flex-wrap justify-between w-full bg-white transition-shadow duration-200 ${scrollPositionY > 0 ? 'shadow-md' : ''}`}
    >
      <div className="flex items-center gap-6">
        <a href="/">
          <h2 className="text-lg font-medium">{fullName}</h2>
        </a>
        <nav className="hidden sm:flex gap-4">{links}</nav>
      </div>
      <div className="flex justify-between gap-2">
        {socials.map((social, idx) => (
          <a
            key={idx}
            href={social.url}
            target="_blank"
            className="text-sm transition-colors duration-150 hover:bg-gray-50 select-none text-gray-700 flex items-center gap-2 border border-gray-200 py-1.5 px-3 rounded-lg"
          >
            <span className="hidden sm:inline">{social.type}</span>
            <div className="w-5 h-5">{social.iconComponent}</div>
          </a>
        ))}
      </div>

      <nav className="flex gap-4 w-full pt-1 sm:hidden">{links}</nav>

      {/* part of the header so that they bounce together when scrolling past the top */}
      <div className="fixed bottom-4 left-4 lg:absolute lg:top-full lg:mt-4 lg:right-4 lg:bottom-auto lg:left-auto">
        {mounted && <ThemeToggle />}
      </div>
    </div>
  )
}

export default Header
