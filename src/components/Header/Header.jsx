import { useEffect, useState } from "react";
import logo from "../../assets/logo.png";

const navItems = ["Home", "Artes", "Quadrinhos", "Sobre", "Contato"];
const ADMIN_IPS = [
  "177.162.122.80",
];
const LOCAL_ADMIN_HOSTS = ["localhost", "127.0.0.1"];

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (LOCAL_ADMIN_HOSTS.includes(window.location.hostname)) {
      setShowAdmin(true);
      return;
    }

    if (!ADMIN_IPS.length) return;

    const controller = new AbortController();

    fetch("https://api.ipify.org?format=json", {
      signal: controller.signal,
    })
      .then((response) => response.json())
      .then(({ ip }) => setShowAdmin(ADMIN_IPS.includes(ip)))
      .catch(() => setShowAdmin(false));

    return () => controller.abort();
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-[#262626] bg-[#0d0d0dd9] backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-6 md:h-18">
        <a href="#home" className="flex items-center" aria-label="Ink & Blood">
          <img
            src={logo}
            alt="Ink & Blood"
            className="h-8 w-auto object-contain md:h-14"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`relative text-xs font-bold uppercase tracking-wide transition-colors ${
                item === "Home"
                  ? "text-white after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:bg-[#ff2a2a]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item}
            </a>
          ))}

          {showAdmin && (
            <a
              href="#admin"
              className="bg-[#ff2a2a] px-4 py-2.5 text-xs font-black uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-[#ff2a2a]"
            >
              Admin
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
