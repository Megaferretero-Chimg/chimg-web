"use client";

import { useRef } from "react";
import Image from "next/image";
import { Download, QrCode, X } from "lucide-react";
import { useLanguage } from "@/components/language-selector";
import styles from "@/app/business-cards/company/page.module.scss";

export default function CompanyCardQr() {
  const { t } = useLanguage();
  const dialog = useRef(null);
  return <>
    <button className={styles.qrTrigger} type="button" onClick={() => dialog.current.showModal()} aria-haspopup="dialog" aria-label={t("Comparte nuestra tarjeta")} title={t("Comparte nuestra tarjeta")}><QrCode size={20} aria-hidden="true" /></button>
    <dialog ref={dialog} className={styles.qrDialog} aria-labelledby="company-qr-title" onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      <div className={styles.qrHeader}><h2 id="company-qr-title">{t("Comparte nuestra tarjeta")}</h2><button type="button" autoFocus onClick={() => dialog.current.close()} aria-label={t("Cerrar")}><X size={22} aria-hidden="true" /></button></div>
      <Image src="/business-cards/company/qr.png" alt={t("Código QR de la tarjeta de CHIMG")} width={280} height={280} />
      <p>{t("Escanea para contactarnos y encontrar tu sucursal más cercana.")}</p>
      <a href="/business-cards/company/qr.png" download="CHIMG-empresa-QR.png"><Download size={18} aria-hidden="true" />{t("Descargar QR")}</a>
    </dialog>
  </>;
}
