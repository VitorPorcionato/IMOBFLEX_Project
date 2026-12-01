import { CookieSettingsButton } from "./CookiePreferences";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";
import BackButton from "./BackButton";
import BrandLogo from "./BrandLogo";
export function Header({ theme = "light" }) {
  return (
    <header className="topbar">
      <div className="container header-inner">
        <div className="header-start">
          <BackButton />
          <Link href="/" className="brand" aria-label="Imobflex, início">
            <BrandLogo
              className="header-brand-logo"
              sizes="(max-width: 640px) 144px, 192px"
              preload
              transparent
            />
          </Link>
        </div>
        <nav className="nav" aria-label="Navegação principal">
          <Link href="/imoveis">Imóveis</Link>
          <Link href="/sobre">Sobre nós</Link>
          <Link href="/contato">Contato</Link>
        </nav>
        <div className="header-tools">
          <Link className="btn secondary small header-account" href="/painel">
            Minha conta
          </Link>
          <ThemeToggle initialTheme={theme} />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-intro">
            <h2>Imobflex</h2>
            <p>
              Seu próximo endereço começa com uma boa escolha. Explore imóveis
              em São Paulo e conte com a nossa equipe para planejar a visita.
            </p>
            <Link href="/contato" className="footer-contact-link">
              Fale com a Imobflex
            </Link>
          </div>
          <nav className="footer-group" aria-labelledby="footer-properties">
            <h2 id="footer-properties">Encontre seu imóvel</h2>
            <Link href="/imoveis?purpose=SALE">Imóveis à venda</Link>
            <Link href="/imoveis?purpose=RENT">Imóveis para alugar</Link>
            <Link href="/imoveis">Explorar catálogo</Link>
          </nav>
          <nav className="footer-group" aria-labelledby="footer-service">
            <h2 id="footer-service">Conte com a gente</h2>
            <Link href="/sobre">Sobre nós</Link>
            <Link href="/contato">Contato</Link>
            <Link href="/painel/visitas">Minhas visitas</Link>
            <Link href="/painel">Minha conta</Link>
          </nav>
          <nav className="footer-group" aria-labelledby="footer-privacy">
            <h2 id="footer-privacy">Privacidade e escolhas</h2>
            <Link href="/privacidade">Política de Privacidade</Link>
            <Link href="/termos">Termos de Uso</Link>
            <Link href="/central-privacidade">Meus dados e privacidade</Link>
            <CookieSettingsButton />
          </nav>
        </div>
        <div className="footer-bottom">
          <p>Imobflex · Compra e locação em São Paulo.</p>
          <p>
            Projeto acadêmico em ambiente de piloto. Os anúncios de demonstração
            são fictícios e estão identificados no catálogo.
          </p>
        </div>
      </div>
    </footer>
  );
}
