import Image from "next/image";
import Link from "next/link";
import { Clock3, Globe, MapPin } from "lucide-react";
import CompanyCardQr from "@/components/company-card-qr";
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
        <div className={styles.information}>
        <section className={styles.customerService} aria-label={t("Atención al cliente")}>
            <a className={styles.whatsapp} href={whatsappUrl(t("Hola, CHIMG. Me gustaría recibir información para mi proyecto."))} target="_blank" rel="noopener noreferrer" title={company.phone} aria-label={`${t("Escríbenos por WhatsApp")} · ${company.phone}`}>
              <span className={styles.whatsappBadge}><WhatsAppIcon size={22} /></span><span>{t("Escríbenos por WhatsApp")}</span>
            </a>
        </section>

        <section className={styles.branches} aria-labelledby="branches-title">
          <h2 id="branches-title" className={styles.sectionTitle}>{t("Visítanos en Ambato y Salcedo")}</h2>
          <div className={styles.branchGrid}>
            {branches.map(branch => <article className={styles.branch} key={branch.name}>
              <div className={styles.branchHeading}><div><p>{t(branch.type)}</p><h3>{branch.name}</h3></div>
                <a className={styles.map} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapQuery)}`} target="_blank" rel="noopener noreferrer" aria-label={t("Cómo llegar a {name}", { name: branch.name })} title={t("Cómo llegar a {name}", { name: branch.name })}><MapPin size={20} aria-hidden="true" /><span>{t("Ver ubicación")}</span></a>
              </div>
              <p className={styles.address}>{branch.address}</p>
              <div className={styles.hours} aria-label={t("Horarios de atención")}>
                <Clock3 size={16} aria-hidden="true" />
                <div className={styles.hoursList}>
                  {[{ value: branch.weekdays, label: "Lun–Vie" }, { value: branch.saturday, label: "Sáb" }, { value: branch.sunday, label: "Dom" }].map(({ value, label }) => <p key={label}>
                    <span className={styles.hoursFull}>{t(value)}</span>
                    <span className={styles.hoursCompact} title={t(value)}><span>{t(label)}</span><span>{value.split(" · ")[1]}</span></span>
                  </p>)}
                </div>
              </div>
            </article>)}
          </div>
        </section>

        </div>
        <footer className={styles.footer}>
        <Link className={styles.website} href="/"><Globe size={21} aria-hidden="true" />{t("Visita nuestra web")}</Link>
        <div className={styles.footerTools}>
        <nav className={styles.social} aria-label={t("Redes sociales")}>
          {socialLinks.map(network => <a key={network.name} href={network.href} target="_blank" rel="noopener noreferrer"
            title={network.name} aria-label={t("{name} de CHIMG (abre en otra pestaña)", { name: network.name })}>
            <span style={{ "--social-icon": `url("${network.icon}")` }} aria-hidden="true" />
          </a>)}
        </nav>
        <CompanyCardQr />
        </div>
        </footer>
      </div>
    </article>
  </main>;
}
