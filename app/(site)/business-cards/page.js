import PageBreadcrumb from "@/components/page-breadcrumb";
import { getTranslator } from "@/lib/i18n/server";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getCardDisplayName, getCardInitials, presentationCards } from "@/lib/presentation-cards";
import styles from "./page.module.scss";

export async function generateMetadata() { const t = await getTranslator(); return { title: t("Nuestro equipo"), description: t("Conoce al equipo de Mega CHIMG y conecta directamente con nuestros colaboradores.") }; }

export default async function CardsPage() {
  const t = await getTranslator();
  return <main id="main-content" className={styles.page}>
    <PageBreadcrumb label="Nuestro equipo" />
    <div className="container">
      <div className={styles.heading}><p className="eyebrow">{t("PERSONAS QUE TE ACOMPAÑAN")}</p><h2 className="section-title">{t("Conecta con nuestro equipo.")}</h2><p>{t("Encuentra a tu contacto en CHIMG y elige cómo conversar.")}</p></div>
      <div className={styles.grid}>{presentationCards.map(card => <Link className={styles.preview} href={`/business-cards/${card.slug}`} key={card.slug}>
        {card.photo ? <span className={styles.portrait}><Image src={card.photo} alt={getCardDisplayName(card)} fill sizes="112px" /></span> : <span className={styles.initials} aria-hidden="true">{getCardInitials(getCardDisplayName(card))}</span>}
        <p>{card.company}</p><h2>{getCardDisplayName(card)}</h2>{card.role && <p>{t(card.role)}</p>}{card.location && <small>{t(card.location)}</small>}
        <span className={styles.action}>{t("Ver tarjeta de contacto")} <ArrowUpRight size={18} aria-hidden="true" /></span>
      </Link>)}</div>
    </div>
  </main>;
}
