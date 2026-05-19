"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function AdminPage() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("SOP");
  const [documentType, setDocumentType] = useState("");
  const [description, setDescription] = useState("");
  const [version, setVersion] = useState("1.0");
  const [reviewDate, setReviewDate] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  async function uploadFile(file: File, folder: string) {
    const fileExt = file.name.split(".").pop();
    const fileName = `${folder}/${Date.now()}-${Math.random()
      .toString(36)
      .substring(2)}.${fileExt}`;

    const { error } = await supabase.storage
      .from("documents")
      .upload(fileName, file);

    if (error) {
      throw error;
    }

    const { data } = supabase.storage
      .from("documents")
      .getPublicUrl(fileName);

    return data.publicUrl;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("Saving document...");

    try {
      let imageUrl = "";
      let fileUrl = "";

      if (imageFile) {
        imageUrl = await uploadFile(imageFile, "images");
      }

      if (pdfFile) {
        fileUrl = await uploadFile(pdfFile, "pdfs");
      }

      const { error } = await supabase.from("documents").insert({
        title,
        category,
        document_type: documentType,
        description,
        version,
        image_url: imageUrl,
        file_url: fileUrl,
        review_date: reviewDate || null,
      });

      if (error) {
        setMessage(`Error saving document: ${error.message}`);
        return;
      }

      setMessage("Document saved successfully.");

      setTitle("");
      setCategory("SOP");
      setDocumentType("");
      setDescription("");
      setVersion("1.0");
      setReviewDate("");
      setImageFile(null);
      setPdfFile(null);
    } catch (error) {
      setMessage("Upload failed. Check your Supabase storage bucket is public and named documents.");
    }
  }

  return (
    <main style={styles.page}>
      <section style={styles.container}>
        <Link href="/" style={styles.backLink}>
          ← Back to Home
        </Link>

        <h1 style={styles.title}>Admin Upload</h1>

        <p style={styles.subtitle}>
          Upload SOPs, Risk Assessments, Toolbox Talks and Safety Documents.
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>Document Title</label>
          <input
            style={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Working at Height SOP"
            required
          />

          <label style={styles.label}>Category</label>
          <select
            style={styles.input}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>SOP</option>
            <option>Risk Assessment</option>
            <option>Toolbox Talk</option>
            <option>Emergency Procedure</option>
            <option>Golden Rule</option>
          </select>

          <label style={styles.label}>Document Type</label>
          <input
            style={styles.input}
            value={documentType}
            onChange={(e) => setDocumentType(e.target.value)}
            placeholder="Working at Height / Underground Works / Traffic Management"
          />

          <label style={styles.label}>Description</label>
          <textarea
            style={styles.textarea}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short summary of the document..."
          />

          <label style={styles.label}>Version</label>
          <input
            style={styles.input}
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            placeholder="1.0"
          />

          <label style={styles.label}>Cover Image</label>
          <input
            type="file"
            accept="image/*"
            style={styles.fileInput}
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
          />

          <label style={styles.label}>PDF / Document</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
            style={styles.fileInput}
            onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
          />

          <label style={styles.label}>Review Date</label>
          <input
            type="date"
            style={styles.input}
            value={reviewDate}
            onChange={(e) => setReviewDate(e.target.value)}
          />

          <button type="submit" style={styles.button}>
            Save Document
          </button>

          {message && <p style={styles.message}>{message}</p>}
        </form>
      </section>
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
    padding: "28px 18px",
  },
  container: {
    maxWidth: "760px",
    margin: "0 auto",
  },
  backLink: {
    color: "#cbd5e1",
    textDecoration: "none",
    fontSize: "16px",
  },
  title: {
    fontSize: "44px",
    marginBottom: "10px",
  },
  subtitle: {
    color: "#cbd5e1",
    marginBottom: "28px",
    fontSize: "18px",
  },
  form: {
    display: "grid",
    gap: "12px",
    background: "rgba(16, 34, 53, 0.9)",
    padding: "22px",
    borderRadius: "18px",
    border: "1px solid rgba(203, 213, 225, 0.2)",
  },
  label: {
    fontWeight: 700,
    marginTop: "10px",
  },
  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: `1px solid ${pink}`,
    background: "#071624",
    color: "white",
    fontSize: "16px",
  },
  textarea: {
    width: "100%",
    minHeight: "110px",
    padding: "14px",
    borderRadius: "12px",
    border: `1px solid ${pink}`,
    background: "#071624",
    color: "white",
    fontSize: "16px",
  },
  fileInput: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: `1px solid ${pink}`,
    background: "#071624",
    color: "white",
    fontSize: "16px",
  },
  button: {
    marginTop: "18px",
    background: pink,
    color: "white",
    border: "none",
    padding: "16px",
    borderRadius: "12px",
    fontSize: "17px",
    fontWeight: 800,
    cursor: "pointer",
  },
  message: {
    color: "#cbd5e1",
    fontWeight: 700,
  },
};