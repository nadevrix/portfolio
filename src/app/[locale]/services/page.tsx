import type { Metadata } from "next";
import Link from "next/link";
import { ProductVideo } from "@/components/site/runway";
import { SiteShell } from "@/components/site/shell";
import { getProduct, services } from "@/data/showcase";
import { readLocale } from "@/lib/locale";
import { getPageMetadata } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

const copy = {
  es: {
    title: "Servicios",
    intro:
      "Hago el producto completo o la parte que te falta. Todo lo de esta página ya lo hice en algo que puedes abrir y probar.",
    with: "Herramientas:",
    seeProduct: "Conocer el producto",
    closing:
      "Cuéntame qué quieres construir y en qué etapa está. Con eso alcanza para empezar a hablar.",
    write: "Escribirme",
  },
  en: {
    title: "Services",
    intro:
      "I build the whole product or the part you are missing. Everything on this page I have already done in something you can open and try.",
    with: "Tools:",
    seeProduct: "About the product",
    closing:
      "Tell me what you want to build and what stage it is at. That is enough to start talking.",
    write: "Write to me",
  },
} as const;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  return getPageMetadata(await readLocale(params), "services");
}

export default async function ServicesPage({ params }: PageProps) {
  const locale = await readLocale(params);
  const t = copy[locale];

  return (
    <SiteShell locale={locale} path="/services" active="services">
      <header className="franja franja-salar">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/bio/dunas.webp" alt="" />
        <div className="contenido">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
      </header>

      <div className="servicios">
        <div className="contenido">
          {services.map((service) => {
            const product = getProduct(service.proof.productId);

            return (
              <section
                className="servicio"
                id={service.id}
                key={service.id}
                data-gesto="reparte"
              >
                <div>
                  <h2>{service.name[locale]}</h2>
                  <p className="servicio-linea">{service.line[locale]}</p>
                  <ul>
                    {service.includes[locale].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {service.stack.length > 0 ? (
                    <p className="servicio-con">
                      {t.with} {service.stack.join(", ")}.
                    </p>
                  ) : null}
                </div>

                {product ? (
                  <div className="servicio-prueba">
                    <ProductVideo product={product} locale={locale} />
                    <p>{service.proof.text[locale]}</p>
                    <ul className="servicio-mas">
                      <li>
                        <Link
                          className="enlace"
                          href={`/${locale}/projects/${product.id}`}
                        >
                          {t.seeProduct}
                          <span className="solo-lector">: {product.name}</span>
                        </Link>
                      </li>
                      {service.more?.map((link) => (
                        <li key={link.href}>
                          <Link className="enlace" href={`/${locale}${link.href}`}>
                            {link.label[locale]}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>
      </div>

      <div className="contenido cierre" data-gesto="reparte">
        <p>{t.closing}</p>
        <Link className="boton" href={`/${locale}/contact`}>
          {t.write}
        </Link>
      </div>
    </SiteShell>
  );
}
