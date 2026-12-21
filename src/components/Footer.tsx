import { Facebook, Instagram, MapPin, Phone, Youtube } from "lucide-react";
import { ACTIVE_SERVICES, CLINIC } from "@/data/clinic";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ClinicLogo } from "./ClinicLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";

const QUICK_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About Our Clinic", href: "#about" },
  { label: "Dental Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Dental Gallery", href: "#gallery" },
  { label: "Book Appointment", href: "#appointment" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-deepNavy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a href="#top" aria-label={CLINIC.name}>
              <ClinicLogo variant="light" />
            </a>
            <p className="mt-5 max-w-sm font-body text-sm leading-relaxed text-iceBlue/75">
              {CLINIC.subtitle} Thoughtful oral health guidance and comfortable dental
              consultations for families in {CLINIC.city}, {CLINIC.state}.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={CLINIC.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-iceBlue transition-colors hover:bg-aquaTeal hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={CLINIC.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-iceBlue transition-colors hover:bg-aquaTeal hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={CLINIC.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-iceBlue transition-colors hover:bg-aquaTeal hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-whatsapp/20 text-whatsapp transition-colors hover:bg-whatsapp hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-aquaTeal">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-iceBlue/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-aquaTeal">
              Dental Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {ACTIVE_SERVICES.slice(0, 7).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="font-body text-sm text-iceBlue/75 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-aquaTeal">
              Contact Info
            </h3>
            <div className="mt-4 space-y-4">
              <a
                href={CLINIC.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 font-body text-sm leading-relaxed text-iceBlue/75 transition-colors hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aquaTeal" />
                <span>{CLINIC.address}</span>
              </a>
              <a
                href={CLINIC.phoneHref}
                className="flex items-center gap-3 font-secondary text-sm font-semibold text-white transition-colors hover:text-aquaTeal"
              >
                <Phone className="h-4 w-4 shrink-0 text-aquaTeal" />
                <span>{CLINIC.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 font-secondary text-xs font-bold text-white transition-transform hover:scale-105"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-body text-xs text-iceBlue/65">
            &copy; {year} {CLINIC.name}, Ludhiana. All rights reserved.
          </p>
          <p className="font-body text-xs text-iceBlue/55">
            Dhuri Line Road, Azad Nagar, Ludhiana, Punjab 141002
          </p>
        </div>
      </div>
    </footer>
  );
}
