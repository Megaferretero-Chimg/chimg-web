"use client";

import { useLanguage } from "./language-selector";
import { whatsappUrl } from "@/lib/site";
import { socialLinks } from "@/lib/social-links";
import styles from "./social-section.module.scss";

const networks = [
  ...socialLinks,
  { name: "WhatsApp", icon: "/icons/whastapp.svg" },
];

export default function SocialSection() {
  const { t } = useLanguage();

  return (
    <nav className={styles.social} aria-label={t("Redes sociales")}>
      {networks.map(network => (
        <a className={styles.link} key={network.name}
          href={network.name === "WhatsApp" ? whatsappUrl(t("Hola, CHIMG. Me gustaría recibir información para mi proyecto.")) : network.href}
          target="_blank" rel="noopener noreferrer"
          title={network.name}
          aria-label={t("{name} de CHIMG (abre en otra pestaña)", { name: network.name })}>
          <span className={styles.icon} style={{ "--social-icon": `url("${network.icon}")` }} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
