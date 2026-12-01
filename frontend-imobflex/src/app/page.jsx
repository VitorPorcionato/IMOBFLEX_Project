import Link from "next/link";
import {
  Search,
  CalendarDays,
  MessagesSquare,
  House,
  Building2,
  Trees,
  BriefcaseBusiness,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { publicApi } from "@/lib/api";
import PropertyCard from "@/components/PropertyCard";
import HeroSlides from "@/components/HeroSlides";
export const dynamic = "force-dynamic";
export default async function Home() {
  let data, error;
  try {
    data = await publicApi("/properties");
  } catch {
    error = true;
  }
  return (
    <>
      <section className="hero home-hero">
        <div className="container home-hero-inner">
          <div className="hero-copy">
            <div className="gold-rule" />
            <h1>
              Seu próximo lugar.
              <br />
              Sua nova história.
            </h1>
            <p>
              Da vida na capital ao ritmo do interior. Descubra casas,
              apartamentos e espaços para trabalhar em São Paulo.
            </p>
            <div className="hero-actions">
              <Link href="/imoveis" className="btn">
                Explorar imóveis
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
              <Link href="/imoveis?purpose=RENT" className="hero-link">
                Quero alugar
              </Link>
            </div>
            <div className="hero-notes">
              <span>
                <MapPin size={17} aria-hidden="true" /> Capital, ABC, litoral e
                interior
              </span>
              <span>
                <CalendarDays size={17} aria-hidden="true" /> Visitas pelo site
              </span>
            </div>
          </div>
          <HeroSlides />
        </div>
      </section>
      <div className="container search-strip">
        <form action="/imoveis" className="search-box">
          <label>
            O que você procura?
            <select name="purpose">
              <option value="SALE">Quero comprar</option>
              <option value="RENT">Quero alugar</option>
            </select>
          </label>
          <label>
            Onde gostaria de morar?
            <input
              name="q"
              placeholder="Cidade, bairro ou CEP"
              maxLength={100}
            />
          </label>
          <button className="btn">
            <Search size={19} />
            Buscar imóveis
          </button>
        </form>
      </div>
      <section
        className="container property-paths"
        aria-label="Buscar por tipo de imóvel"
      >
        {[
          [House, "Casas", "HOUSE", "Mais espaço para viver"],
          [
            Building2,
            "Apartamentos",
            "APARTMENT",
            "Sua rotina, bem localizada",
          ],
          [Trees, "Terrenos", "LAND", "Um novo projeto começa aqui"],
          [
            BriefcaseBusiness,
            "Comerciais",
            "COMMERCIAL",
            "Lugar para suas ideias",
          ],
        ].map(([Icon, title, type, text]) => (
          <Link
            key={type}
            href={`/imoveis?type=${type}`}
            className="property-path"
          >
            <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
            <span>
              <strong>{title}</strong>
              <small>{text}</small>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </section>
      <section className="container section featured-section">
        <div className="section-heading">
          <div>
            <h2>Encontre seu jeito de morar</h2>
            <p className="muted">
              Explore os novos espaços do nosso catálogo de demonstração.
            </p>
          </div>
          <Link href="/imoveis" className="btn secondary">
            Ver todos os imóveis
          </Link>
        </div>
        <div className="properties">
          {error ? (
            <div className="empty">
              <h3>O catálogo está temporariamente indisponível</h3>
              <p>Tente novamente em alguns instantes.</p>
              <Link href="/imoveis" className="btn secondary">
                Consultar catálogo
              </Link>
            </div>
          ) : data.items.length ? (
            data.items
              .slice(0, 6)
              .map((p) => <PropertyCard key={p.id} property={p} />)
          ) : (
            <div className="empty">
              <h3>Novos imóveis em breve</h3>
              <p>
                Nossa equipe está preparando o catálogo. Volte em breve para
                conhecer as opções.
              </p>
            </div>
          )}
        </div>
      </section>
      <section className="regions-section">
        <div className="container section">
          <div className="section-heading">
            <div>
              <h2>Um novo endereço, muitas possibilidades</h2>
              <p className="muted">
                Escolha uma região e conheça os imóveis disponíveis.
              </p>
            </div>
          </div>
          <div className="regions-grid">
            {[
              [
                "São Paulo",
                "Da Vila Mariana a Pinheiros",
                "/regions-capital.jpg",
              ],
              ["Santo André", "Descubra os espaços do ABC", "/regions-abc.jpg"],
              ["Campinas", "Novos planos no interior", "/regions-interior.jpg"],
            ].map(([city, text, photo]) => (
              <Link
                className="region-card"
                key={city}
                href={`/imoveis?q=${encodeURIComponent(city)}`}
              >
                <img
                  src={photo}
                  alt=""
                  loading="lazy"
                  width="800"
                  height="600"
                />
                <div>
                  <MapPin size={20} aria-hidden="true" />
                  <h3>{city}</h3>
                  <p>{text}</p>
                  <span>
                    Explorar região{" "}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="region-note muted">
            Fotografias ilustrativas. Os anúncios são fictícios e utilizam
            localidades reais para demonstrar a experiência.
          </p>
        </div>
      </section>
      <section className="journey-section" aria-labelledby="journey-title">
        <div className="container section journey">
          <div className="section-heading">
            <div>
              <h2 id="journey-title">Da busca à visita, com você.</h2>
              <p className="muted">
                Veja como dar os próximos passos na Imobflex.
              </p>
            </div>
          </div>
          <ol className="steps journey-cards">
            <li>
              <div className="journey-card-top">
                <Search size={24} aria-hidden="true" />
                <span>Passo 1</span>
              </div>
              <h3>Encontre seu espaço</h3>
              <p className="muted">
                Compare localização, características e valores com informações
                claras.
              </p>
            </li>
            <li>
              <div className="journey-card-top">
                <CalendarDays size={24} aria-hidden="true" />
                <span>Passo 2</span>
              </div>
              <h3>Escolha um horário</h3>
              <p className="muted">
                Solicite sua visita online e acompanhe a confirmação na sua
                conta.
              </p>
            </li>
            <li>
              <div className="journey-card-top">
                <MessagesSquare size={24} aria-hidden="true" />
                <span>Passo 3</span>
              </div>
              <h3>Converse com a equipe</h3>
              <p className="muted">
                Tire suas dúvidas sobre o imóvel e receba orientação para o
                próximo passo.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section
        className="container section home-next"
        aria-labelledby="next-step-title"
      >
        <div className="section-heading">
          <div>
            <h2 id="next-step-title">Como podemos ajudar agora?</h2>
            <p>
              Explore as opções no seu ritmo ou converse com quem pode orientar
              sua busca.
            </p>
          </div>
        </div>
        <div className="home-next-grid">
          <Link href="/imoveis" className="next-card next-card-primary">
            <House size={28} aria-hidden="true" />
            <h3>Quero encontrar um imóvel</h3>
            <p>
              Compare casas, apartamentos e espaços comerciais para comprar ou
              alugar.
            </p>
            <span>
              Explorar imóveis <ArrowUpRight size={20} aria-hidden="true" />
            </span>
          </Link>
          <Link href="/contato" className="next-card">
            <MessagesSquare size={28} aria-hidden="true" />
            <h3>Quero conversar com a equipe</h3>
            <p>
              Envie suas dúvidas sobre um imóvel ou peça orientação para agendar
              sua visita.
            </p>
            <span>
              Entrar em contato <ArrowUpRight size={20} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
