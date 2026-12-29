import {motion} from 'framer-motion'
export default function Links({ closeSidebar }) {
    const items = [
        "Home",
        "Services",
        "Projets",
        "Contact"
    ]
  return (
    <nav className="links" aria-label="Navigation principale">
        {items.map(item=>(
            <motion.a href={`#${item}`} key={item} whileHover={{scale:1.1}} whileTap={{scale:.9}} onClick={closeSidebar}>{item}</motion.a>
        ))}
    </nav>
  )
}
