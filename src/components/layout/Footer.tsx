import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { services, siteConfig, buildWhatsAppLink, defaultWhatsAppMessage } from "@/lib/site-config";
import { cities } from "@/lib/cities";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="Analisarty Negócios Online">
            <Logo />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
            {siteConfig.description}
          </p>
          <div className="mt-5 flex items-center gap-4">
            <a
              href={buildWhatsAppLink(defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="transition-transform hover:scale-110"
            >
              <Image src="/images/whatsapp-icon.png" alt="" width={30} height={30} className="size-[30px]" />
            </a>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-transform hover:scale-110"
            >
              <Image src="/images/instagram-icon.png" alt="" width={30} height={30} className="size-[30px] rounded-[8px]" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-transform hover:scale-110"
            >
              <Image src="/images/linkedin-icon.png" alt="" width={30} height={30} className="size-[30px] rounded-[6px]" />
            </a>
            <a
              href={siteConfig.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="transition-transform hover:scale-110"
            >
              <Image src="/images/tiktok-icon.png" alt="" width={30} height={30} className="size-[30px] rounded-[8px]" />
            </a>
          </div>
          <div className="mt-4 flex flex-col gap-1.5">
            <a
              href={siteConfig.googleMapsProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm text-blue-300 underline decoration-blue-300/30 underline-offset-2 hover:text-blue-200"
            >
              Ver avaliações no Google
            </a>
            <a
              href={siteConfig.googleReviewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm text-blue-300 underline decoration-blue-300/30 underline-offset-2 hover:text-blue-200"
            >
              Deixar uma avaliação
            </a>
          </div>
          <address className="mt-4 text-sm not-italic leading-relaxed text-white/50">
            {siteConfig.address.street} - {siteConfig.address.neighborhood}
            <br />
            {siteConfig.address.city} - {siteConfig.address.state}, {siteConfig.address.postalCode}
          </address>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Soluções</p>
          <ul className="mt-4 space-y-3">
            {services.map((service) => (
              <li key={service.id}>
                <Link href={`/servicos/${service.id}`} className="text-sm text-white/55 transition-colors hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Atendemos</p>
          <ul className="mt-4 space-y-3">
            {cities.map((city) => (
              <li key={city.slug}>
                <Link
                  href={`/agencia-de-marketing-em-${city.slug}`}
                  className="text-sm text-white/55 transition-colors hover:text-white"
                >
                  {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Empresa</p>
          <ul className="mt-4 space-y-3">
            <li><Link href="/sobre" className="text-sm text-white/55 transition-colors hover:text-white">Sobre a Analisarty</Link></li>
            <li><Link href="/blog" className="text-sm text-white/55 transition-colors hover:text-white">Blog</Link></li>
            <li><Link href="/#faq" className="text-sm text-white/55 transition-colors hover:text-white">Perguntas frequentes</Link></li>
            <li><Link href="/#diagnostico" className="text-sm text-white/55 transition-colors hover:text-white">Diagnóstico gratuito</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Legal</p>
          <ul className="mt-4 space-y-3">
            <li><Link href="/privacidade" className="text-sm text-white/55 transition-colors hover:text-white">Política de Privacidade</Link></li>
            <li><Link href="/termos" className="text-sm text-white/55 transition-colors hover:text-white">Termos de Uso</Link></li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/40 sm:flex-row">
        <p>© {year} Analisarty Negócios Online. Todos os direitos reservados.</p>
        <p>{siteConfig.areaServed}</p>
      </Container>
    </footer>
  );
}
