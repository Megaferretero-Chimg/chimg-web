import Image from "next/image";
import Link from "next/link";
import { Clock3, Download, Globe, MapPin, Phone } from "lucide-react";
import LanguageSelector from "@/components/language-selector";
import WhatsAppIcon from "@/components/whatsapp-icon";
import { getTranslator } from "@/lib/i18n/server";
import { branches, company, whatsappUrl } from "@/lib/site";
import { socialLinks } from "@/lib/social-links";
import ambato from "@/public/banners/chimg-widescreen-v1.png";
import styles from "./page.module.scss";

export async function generateMetadata() {
  const t = await getTranslator();
  return {
    title: t("Tarjeta de presentación de la empresa"),
    description: t("Contacta con CHIMG. Atención al cliente, direcciones, ubicaciones y horarios de nuestras sucursales en Ambato y Salcedo."),
    alternates: { canonical: "https://mega-chimg.com/business-cards/company" },
  };
}

export default async function CompanyCardPage() {
  const t = await getTranslator();
  return <main id="main-content" className={styles.page}>
    <div className={styles.backdrop} aria-hidden="true">
      <Image src={ambato} alt="" fill sizes="100vw" priority />
    </div>
    <article className={styles.card} aria-labelledby="company-title">
      <div className={styles.hero}>
        <div className={styles.topbar}>
          <span className={styles.tag}>{t("SIEMPRE CERCA DE TI")}</span>
          <LanguageSelector />
        </div>
        <Image className={styles.logo} src="/logo-chimg-w.svg" alt="Mega CHIMG" width={288} height={112} priority />
        <h1 id="company-title">{t("Construimos contigo,")}{" "}<span>{t("transformamos tus espacios.")}</span></h1>
        <p className={styles.cities}>Ambato · Salcedo · Ecuador</p>
      </div>

      <div className={styles.content}>
        <section aria-labelledby="customer-service-title">
          <h2 id="customer-service-title" className={styles.sectionTitle}>{t("Atención al cliente")}</h2>
          <div className={styles.contactActions}>
            <a className={styles.whatsapp} href={whatsappUrl(t("Hola, CHIMG. Me gustaría recibir información para mi proyecto."))} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={25} /><span><strong>{t("Escríbenos por WhatsApp")}</strong><span>{company.phone}</span></span>
            </a>
            <a className={styles.phone} href={company.phoneHref}><Phone size={21} aria-hidden="true" /><span>{t("Llamar")}</span></a>
          </div>
        </section>

        <section className={styles.branches} aria-labelledby="branches-title">
          <h2 id="branches-title" className={styles.sectionTitle}>{t("Nuestras sucursales")}</h2>
          <div className={styles.branchGrid}>
            {branches.map(branch => <article className={styles.branch} key={branch.name}>
              <div className={styles.branchHeading}><MapPin size={22} aria-hidden="true" /><div><p>{t(branch.type)}</p><h3>{branch.name}</h3></div></div>
              <p className={styles.address}>{branch.address}</p>
              <div className={styles.hours}><Clock3 size={18} aria-hidden="true" /><div><h4>{t("Horarios de atención")}</h4><p>{t(branch.weekdays)}</p><p>{t(branch.saturday)}</p><p>{t(branch.sunday)}</p></div></div>
              <a className={styles.map} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapQuery)}`} target="_blank" rel="noopener noreferrer" aria-label={t("Cómo llegar a {name}", { name: branch.name })}><MapPin size={18} aria-hidden="true" />{t("Ver ubicación")}</a>
            </article>)}
          </div>
        </section>

        <Link className={styles.website} href="/"><Globe size={21} aria-hidden="true" />{t("Visita nuestra web")}</Link>
        <nav className={styles.social} aria-label={t("Redes sociales")}>
          {socialLinks.map(network => <a key={network.name} href={network.href} target="_blank" rel="noopener noreferrer"
            title={network.name} aria-label={t("{name} de CHIMG (abre en otra pestaña)", { name: network.name })}>
            <span style={{ "--social-icon": `url("${network.icon}")` }} aria-hidden="true" />
          </a>)}
        </nav>
        <details className={styles.qr}>
          <summary>{t("Comparte nuestra tarjeta")}</summary>
          <div className={styles.qrContent}>
            <Image src="/business-cards/company/qr.png" alt={t("Código QR de la tarjeta de CHIMG")} width={240} height={240} />
            <p>{t("Escanea para contactarnos y encontrar tu sucursal más cercana.")}</p>
            <a href="/business-cards/company/qr.png" download="CHIMG-empresa-QR.png"><Download size={18} aria-hidden="true" />{t("Descargar QR")}</a>
          </div>
        </details>
      </div>
    </article>
  </main>;
}
