import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="Bilat Bangla Logo"
                width={50}
                height={50}
                className="h-12 w-12 object-contain"
              />
              <div>
                <h3 className="text-lg font-bold">Bilat Bangla</h3>
                <p className="text-sm text-secondary-foreground/80">Money Transfer & Travel</p>
              </div>
            </div>
            <p className="text-sm text-secondary-foreground/80 leading-relaxed">
              Your trusted partner for money transfer and travel services in London.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#services"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>Unit-2, 211 Ilford Lane</li>
              <li>Ilford, IG1 2RU</li>
              <li>London, United Kingdom</li>
              <li className="pt-2">
                <a href="tel:+447864327790" className="hover:text-secondary-foreground transition-colors">
                  +44 7864 327790
                </a>
              </li>
              <li>
                <a href="mailto:bb@bilatbangla.com" className="hover:text-secondary-foreground transition-colors">
                  bb@bilatbangla.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/20 pt-8 text-center text-sm text-secondary-foreground/80">
          <p>&copy; {new Date().getFullYear()} Bilat Bangla. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
