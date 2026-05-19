"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type DocumentItem = {
  id: string;
  title: string;
  category: string | null;
  description: string | null;
  image_url: string | null;
  file_url: string | null;
  version: string | null;
};

const translations = {
  English: {
    back: "← Back",
    language: "🌐 Language",
    title: "SOP Library",
    subtitle: "Standard Operating Procedures and Safe Systems of Work.",
    loading: "Loading...",
    sop: "SOP",
    version: "Version",
    openDocument: "Open Document",
  },
  Polish: {
    back: "← Powrót",
    language: "🌐 Język",
    title: "Biblioteka SOP",
    subtitle: "Standardowe procedury operacyjne i bezpieczne systemy pracy.",
    loading: "Ładowanie...",
    sop: "SOP",
    version: "Wersja",
    openDocument: "Otwórz dokument",
  },
  Romanian: {
    back: "← Înapoi",
    language: "🌐 Limbă",
    title: "Bibliotecă SOP",
    subtitle: "Proceduri operaționale standard și sisteme sigure de lucru.",
    loading: "Se încarcă...",
    sop: "SOP",
    version: "Versiune",
    openDocument: "Deschide documentul",
  },
  Spanish: {
    back: "← Volver",
    language: "🌐 Idioma",
    title: "Biblioteca SOP",
    subtitle: "Procedimientos operativos estándar y sistemas seguros de trabajo.",
    loading: "Cargando...",
    sop: "SOP",
    version: "Versión",
    openDocument: "Abrir documento",
  },
  Portuguese: {
    back: "← Voltar",
    language: "🌐 Idioma",
    title: "Biblioteca SOP",
    subtitle: "Procedimentos operacionais padrão e sistemas seguros de trabalho.",
    loading: "A carregar...",
    sop: "SOP",
    version: "Versão",
    openDocument: "Abrir documento",
  },
};

export default function SOPLibraryPage() {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] =
    useState<keyof typeof translations>("English");

  const t = translations[language];

  useEffect(() => {
    async function loadDocuments() {
      const { data } = await supabase
        .from("documents")
        .select("*")
        .order("created_at", { ascending: false });

      if (data) setDocuments(data);
      setLoading(false);
    }

    loadDocuments();
  }, []);

  return (
    <main style={styles.page}>
      <div style={styles.topBar}>
        <Link href="/" style={styles.back}>
          {t.back}
        </Link>

        <div style={styles.translateControls}>
          <span>{t.language}</span>

          <select
            value={language}
            onChange={(e) =>
              setLanguage(e.target.value as keyof typeof translations)
            }
            style={styles.select}
          >
            <option>English</option>
            <option>Polish</option>
            <option>Romanian</option>
            <option>Spanish</option>
            <option>Portuguese</option>
          </select>
        </div>
      </div>

      <h1 style={styles.title}>{t.title}</h1>

      <p style={styles.subtitle}>{t.subtitle}</p>

      {loading && <div style={styles.loading}>{t.loading}</div>}

      <div style={styles.grid}>
        {documents.map((doc) => (
          <div key={doc.id} style={styles.card}>
            {doc.image_url && (
              <div style={styles.imageWrap}>
                <Image
                  src={doc.image_url}
                  alt={doc.title}
                  fill
                  unoptimized
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
              </div>
            )}

            <div style={styles.content}>
              <h2 style={styles.cardTitle}>{doc.title}</h2>

              <p style={styles.description}>{doc.description}</p>

              <div style={styles.tagRow}>
                <div style={styles.tag}>{t.sop}</div>

                {doc.version && (
                  <div style={styles.tag}>
                    {t.version} {doc.version}
                  </div>
                )}
              </div>

              <div style={styles.buttonRow}>
                <a
                  href={doc.file_url || "#"}
                  target="_blank"
                  style={styles.button}
                >
                  {t.openDocument}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

const pink = "#d1008f";

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: "100vh",
    background: "#071624",
    color: "white",
    padding: "30px",
    fontFamily: "Arial, sans-serif",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
    flexWrap: "wrap",
    gap: "12px",
  },
  back: {
    color: "white",
    textDecoration: "none",
    fontSize: "20px",
  },
  translateControls: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "20px",
  },
  select: {
    background: "#102235",
    color: "white",
    border: `1px solid ${pink}`,
    padding: "10px 16px",
    borderRadius: "999px",
    fontSize: "18px",
  },
  title: {
    fontSize: "72px",
    marginBottom: "14px",
    marginTop: "10px",
  },
  subtitle: {
    color: "#cbd5e1",
    fontSize: "24px",
    marginBottom: "40px",
  },
  loading: {
    background: "#102235",
    padding: "20px",
    borderRadius: "20px",
  },
  grid: {
    display: "grid",
    gap: "30px",
  },
  card: {
    background: "#102235",
    borderRadius: "28px",
    overflow: "hidden",
  },
  imageWrap: {
    position: "relative",
    width: "100%",
    height: "300px",
  },
  content: {
    padding: "28px",
  },
  cardTitle: {
    fontSize: "56px",
    margin: "0 0 12px",
  },
  description: {
    color: "#cbd5e1",
    fontSize: "28px",
    marginBottom: "22px",
  },
  tagRow: {
    display: "flex",
    gap: "14px",
    marginBottom: "24px",
    flexWrap: "wrap",
  },
  tag: {
    background: pink,
    padding: "10px 18px",
    borderRadius: "999px",
    fontWeight: 700,
    fontSize: "20px",
  },
  buttonRow: {
    display: "flex",
    gap: "14px",
  },
  button: {
    background: pink,
    color: "white",
    textDecoration: "none",
    padding: "18px 24px",
    borderRadius: "16px",
    fontWeight: 700,
    fontSize: "24px",
    display: "inline-block",
  },
};