"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const translations = {
  English: {
    title: "Do Things Right",
    subtitle:
      "Quick access to SOPs, Risk Assessments, Toolbox Talks and Emergency Information.",
    search:
      "Search ladder, chamber, GDU, traffic management...",
    sop: "SOP Library",
    risk: "Risk Assessments",
    toolbox: "Toolbox Talks",
    emergency: "Emergency Contacts",
    golden: "Golden Rules",
    translate: "🌐 Translate",
    footerTitle: "Stay Safe. Work Smart. Go Home Safe.",
    footerText: "Every day. Every task. Do things right.",
  },

  Polish: {
    title: "Rób Rzeczy Właściwie",
    subtitle:
      "Szybki dostęp do SOP, ocen ryzyka, odpraw i informacji awaryjnych.",
    search:
      "Szukaj drabin, komór, GDU, zarządzania ruchem...",
    sop: "Biblioteka SOP",
    risk: "Oceny Ryzyka",
    toolbox: "Odprawy",
    emergency: "Kontakty Awaryjne",
    golden: "Złote Zasady",
    translate: "🌐 Tłumacz",
    footerTitle:
      "Pracuj bezpiecznie. Pracuj mądrze. Wróć bezpiecznie.",
    footerText: "Każdego dnia. Każde zadanie.",
  },

  Romanian: {
    title: "Fă Lucrurile Corect",
    subtitle:
      "Acces rapid la SOP-uri, evaluări de risc și informații de urgență.",
    search:
      "Caută scară, cameră, GDU, management trafic...",
    sop: "Bibliotecă SOP",
    risk: "Evaluări de Risc",
    toolbox: "Ședințe Toolbox",
    emergency: "Contacte Urgență",
    golden: "Reguli de Aur",
    translate: "🌐 Traduce",
    footerTitle:
      "Lucrează în siguranță. Lucrează inteligent.",
    footerText: "În fiecare zi. Fă lucrurile corect.",
  },

  Portuguese: {
    title: "Faça as Coisas Certas",
    subtitle:
      "Acesso rápido a SOPs, avaliações de risco e informações de emergência.",
    search:
      "Pesquisar escada, câmara, GDU, gestão de tráfego...",
    sop: "Biblioteca SOP",
    risk: "Avaliações de Risco",
    toolbox: "Briefings",
    emergency: "Contactos de Emergência",
    golden: "Regras de Ouro",
    translate: "🌐 Traduzir",
    footerTitle:
      "Trabalhe com segurança. Trabalhe de forma inteligente.",
    footerText: "Todos os dias. Faça as coisas certas.",
  },

  Spanish: {
    title: "Haz Las Cosas Bien",
    subtitle:
      "Acceso rápido a SOP, evaluaciones de riesgos e información de emergencia.",
    search:
      "Buscar escalera, cámara, GDU, gestión de tráfico...",
    sop: "Biblioteca SOP",
    risk: "Evaluaciones de Riesgo",
    toolbox: "Charlas Toolbox",
    emergency: "Contactos de Emergencia",
    golden: "Reglas de Oro",
    translate: "🌐 Traducir",
    footerTitle:
      "Trabaja seguro. Trabaja inteligente.",
    footerText: "Cada día. Haz las cosas bien.",
  },
};

export default function HomePage() {
  const [language, setLanguage] =
    useState<keyof typeof translations>("English");

  const t = translations[language];

  const cards = [
    { icon: "📄", title: t.sop, href: "/sop-library" },
    { icon: "🛡️", title: t.risk, href: "#" },
    { icon: "👥", title: t.toolbox, href: "#" },
    { icon: "📞", title: t.emergency, href: "#" },
    { icon: "⭐", title: t.golden, href: "#" },
  ];

  return (
    <main style={styles.page}>
      <div style={styles.topArc} />
      <div style={styles.bottomArc} />

      <section style={styles.container}>
        <div style={styles.translateBar}>
          <span>{t.translate}</span>

          <select
            value={language}
            onChange={(e) =>
              setLanguage(
                e.target.value as keyof typeof translations
              )
            }
            style={styles.select}
          >
            <option>English</option>
            <option>Polish</option>
            <option>Romanian</option>
            <option>Portuguese</option>
            <option>Spanish</option>
          </select>
        </div>

        <Image
          src="/entegro-logo.png"
          alt="Entegro"
          width={320}
          height={220}
          style={styles.logo}
          priority
        />

        <h1 style={styles.title}>{t.title}</h1>

        <p style={styles.subtitle}>{t.subtitle}</p>

        <div style={styles.searchBox}>
          <span style={styles.searchIcon}>⌕</span>

          <input
            placeholder={t.search}
            style={styles.searchInput}
          />
        </div>

        <div style={styles.cardList}>
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              style={styles.card}
            >
              <span style={styles.cardIcon}>
                {card.icon}
              </span>

              <span style={styles.cardText}>
                {card.title}
              </span>

              <span style={styles.arrow}>›</span>
            </Link>
          ))}
        </div>
      </section>

      <footer style={styles.footer}>
        <div style={styles.footerIcon}>🛡️</div>

        <div>
          <strong style={styles.footerTitle}>
            {t.footerTitle}
          </strong>

          <p style={styles.footerText}>
            {t.footerText}
          </p>
        </div>
      </footer>
    </main>
  );
}

const pink = "#d1008f";

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top, #163047 0%, #071624 48%, #050d16 100%)",
    color: "white",
    fontFamily: "Arial, sans-serif",
    padding: "28px 18px 0",
    position: "relative",
    overflow: "hidden",
  },

  container: {
    maxWidth: "760px",
    margin: "0 auto",
    textAlign: "center",
    position: "relative",
    zIndex: 2,
  },

  translateBar: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "10px",
    marginBottom: "10px",
    color: "white",
    fontWeight: 700,
  },

  select: {
    background: "#102235",
    color: "white",
    border: `1px solid ${pink}`,
    borderRadius: "999px",
    padding: "8px 12px",
    fontSize: "14px",
  },

  logo: {
    width: "260px",
    height: "auto",
    margin: "0 auto 20px",
    display: "block",
  },

  title: {
    fontSize: "52px",
    lineHeight: "1.05",
    margin: "10px 0 18px",
    fontWeight: 800,
  },

  subtitle: {
    color: "#cbd5e1",
    fontSize: "22px",
    lineHeight: "1.4",
    maxWidth: "620px",
    margin: "0 auto 34px",
  },

  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    border: `2px solid ${pink}`,
    borderRadius: "18px",
    padding: "0 18px",
    height: "68px",
    marginBottom: "22px",
    background: "rgba(7, 22, 36, 0.72)",
  },

  searchIcon: {
    color: pink,
    fontSize: "38px",
    lineHeight: 1,
  },

  searchInput: {
    width: "100%",
    background: "transparent",
    border: "none",
    outline: "none",
    color: "white",
    fontSize: "20px",
  },

  cardList: {
    display: "grid",
    gap: "12px",
  },

  card: {
    width: "100%",
    minHeight: "82px",
    background: "rgba(16, 34, 53, 0.88)",
    border: "1px solid rgba(203, 213, 225, 0.28)",
    borderRadius: "18px",
    color: "white",
    display: "grid",
    gridTemplateColumns: "58px 1fr 30px",
    alignItems: "center",
    padding: "0 24px",
    cursor: "pointer",
    textAlign: "left",
    textDecoration: "none",
  },

  cardIcon: {
    fontSize: "32px",
  },

  cardText: {
    fontSize: "24px",
    fontWeight: 700,
  },

  arrow: {
    color: pink,
    fontSize: "44px",
    lineHeight: 1,
  },

  footer: {
    marginTop: "46px",
    background: "rgba(16, 34, 53, 0.92)",
    padding: "28px 20px",
    display: "flex",
    justifyContent: "center",
    gap: "22px",
    alignItems: "center",
    position: "relative",
    zIndex: 2,
  },

  footerIcon: {
    fontSize: "42px",
  },

  footerTitle: {
    color: pink,
    fontSize: "22px",
  },

  footerText: {
    margin: "6px 0 0",
    color: "#cbd5e1",
    fontSize: "17px",
  },

  topArc: {
    position: "absolute",
    top: "-90px",
    right: "-90px",
    width: "220px",
    height: "220px",
    border: `28px solid ${pink}`,
    borderRadius: "50%",
    opacity: 0.45,
  },

  bottomArc: {
    position: "absolute",
    bottom: "-90px",
    left: "-90px",
    width: "240px",
    height: "240px",
    border: `28px solid ${pink}`,
    borderRadius: "50%",
    opacity: 0.45,
  },
};