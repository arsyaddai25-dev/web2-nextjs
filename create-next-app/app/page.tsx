import Link from "next/link";

export default function Home() {
  return (
    <main style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      textAlign: "center",
      background: "linear-gradient(135deg, #072742, #00f2fe)",
      color: "white",
      fontFamily: "Arial"
    }}>
      
      <h1 style={{fontSize: "3rem", marginBottom: "10px"}}>
        Selamat Datang di Website Next.js 🚀
      </h1>

      <p style={{fontSize: "1.2rem", maxWidth: "600px"}}>
        Ini adalah halaman utama yang dibuat menggunakan framework 
        Next.js untuk tugas praktikum Web Programming.
      </p>

      <div style={{marginTop: "30px"}}>
        <Link href="/about">
          <button style={{
            padding: "12px 25px",
            fontSize: "16px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "white",
            color: "#05172b",
            cursor: "pointer",
            fontWeight: "bold"
          }}>
            Lihat Halaman About
          </button>
        </Link>
      </div>

      <footer style={{position: "absolute", bottom: "20px", fontSize: "14px"}}>
        © 2026 Website Next.js | Praktikum Web 2
      </footer>

    </main>
  );
}