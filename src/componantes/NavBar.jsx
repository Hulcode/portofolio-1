import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpened, setIsMenuOpened] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.screenY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={` w-full fixed z-40 transition-all duration-300 
${isScrolled ? "backdrop-blur-md py-3 bg-background/80 shadow-xm" : "py-5"}`}
    >
      <div className="container flex flex-row items-center justify-around">
        <a
          className="relative z-10 text-xl font-bold text-primary"
          href="#hero"
        >
          <span className="text-glow text-foreground">Al-Hassan</span> Soliman
        </a>

        <div className="hidden md:flex space-x-8 ">
          {navItems.map((item, key) => {
            return (
              <a
                key={key}
                href={item.href}
                className="text-foreground/80 hover:text-primary transition-colors duration-300"
              >
                {item.name}
              </a>
            );
          })}
        </div>

        <button
          className="md:hidden p-2 text-foreground z-50"
          onClick={() => {
            setIsMenuOpened(!isMenuOpened);
          }}
          aria-label={isMenuOpened ? "Close Menu" : "Open Menu"}
        >
          {isMenuOpened ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div
          className={`fixed inset-0 bg-background/90 backdrop-blur-md z-40 
        flex flex-col items-center justify-center transition-all duration-300  md:hidden
        ${isMenuOpened ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"} `}
        >
          <div className=" space-y-8 flex flex-col text-xl ">
            {navItems.map((item, key) => {
              return (
                <a
                  key={key}
                  href={item.href}
                  className="text-foreground/80 hover:text-primary
                 transition-colors duration-300"
                  onClick={() => setIsMenuOpened(false)}
                >
                  {item.name}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
