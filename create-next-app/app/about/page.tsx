import Link from "next/link";

export default function About() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg,#667eea,#764ba2)",
        color: "white",
        textAlign: "center",
        fontFamily: "Arial",
        padding: "20px"
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>
        Tentang Website Ini
      </h1>

      <p style={{ maxWidth: "600px", fontSize: "18px", lineHeight: "1.6" }}>
        Website ini dibuat menggunakan framework <b>Next.js</b> sebagai bagian
        dari tugas praktikum Web Programming. Halaman ini berisi informasi
        mengenai pembuat website dan tujuan pembuatan project ini.
      </p>

      <div
        style={{
          marginTop: "30px",
          background: "white",
          color: "#333",
          padding: "25px",
          borderRadius: "10px",
          width: "320px"
        }}
      >
        <h2>Profil Pembuat</h2>
        <p>Nama : Naufal Gian Da'i Arsyad</p>
        <p>NIM : 3.34.24.0.17</p>
        <p>KELAS : IK-2A</p>
        <p>Program Studi : D3 Teknik Informatika</p>
      </div>

      <div style={{ marginTop: "30px" }}>
        <Link href="/">
          <button
            style={{
              padding: "12px 25px",
              borderRadius: "8px",
              border: "none",
              fontSize: "16px",
              cursor: "pointer",
              background: "#ffffff",
              color: "#764ba2",
              fontWeight: "bold"
            }}
          >
            Kembali ke Home
          </button>
        </Link>
      </div>
    </main>
  );
}