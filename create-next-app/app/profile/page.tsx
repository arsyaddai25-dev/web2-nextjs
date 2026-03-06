"use client";

import Link from "next/link";
import { MouseEvent } from "react";

export default function About() {
  // Handler untuk efek Hover pada tombol
  const handleMouseOver = (e: MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.boxShadow = "0 0 20px #00ffff, 0 0 40px #00ffff";
    target.style.background = "#00ffff";
    target.style.color = "#000";
    target.style.transform = "translateY(-3px)";
  };

  const handleMouseOut = (e: MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.boxShadow = "0 0 10px #00ffff, inset 0 0 5px #00ffff";
    target.style.background = "transparent";
    target.style.color = "#00ffff";
    target.style.transform = "translateY(0)";
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#050505",
        backgroundImage: `
          radial-gradient(circle at 50% 30%, #004d4d 0%, transparent 50%),
          radial-gradient(circle at 90% 90%, #0a0a2e 0%, transparent 40%)
        `,
        color: "white",
        textAlign: "center",
        fontFamily: "'Inter', sans-serif",
        padding: "40px 20px",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Import Font & Global Animation */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Inter:wght@300;400;600&display=swap');
        
        @keyframes scanline {
          0% { bottom: 100%; }
          100% { bottom: 0%; }
        }
      `}</style>

      {/* Grid Overlay */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, width: "100%", height: "100%",
        backgroundImage: "linear-gradient(rgba(0, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.02) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        pointerEvents: "none"
      }} />

      <h1 style={{ 
        fontSize: "3rem", 
        fontFamily: "'Orbitron', sans-serif",
        marginBottom: "20px",
        color: "#fff",
        textShadow: "0 0 15px #00ffff",
        letterSpacing: "2px"
      }}>
        PROFILE SAYA
      </h1>

      {/* Kartu Profil dengan Efek Glassmorphism */}
      <div
        style={{
          marginTop: "20px",
          background: "rgba(255, 255, 255, 0.03)",
          backdropFilter: "blur(10px)", // Efek kaca buram
          color: "#fff",
          padding: "40px",
          borderRadius: "15px",
          width: "100%",
          maxWidth: "450px",
          border: "1px solid rgba(0, 255, 255, 0.3)",
          boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.8), inset 0 0 15px rgba(0, 255, 255, 0.1)",
          textAlign: "left"
        }}
      >
        <h2 style={{ 
          fontFamily: "'Orbitron', sans-serif", 
          color: "#00ffff", 
          borderBottom: "1px solid #00ffff",
          paddingBottom: "10px",
          marginBottom: "20px",
          fontSize: "1.5rem"
        }}>
          DATA PROFILE
        </h2>
        
        <div style={{ lineHeight: "2", fontSize: "16px", fontFamily: "'Inter', sans-serif" }}>
          <p><strong style={{ color: "#00ffff" }}>NAMA :</strong> Naufal Gian Da'i Arsyad</p>
          <p><strong style={{ color: "#00ffff" }}>NIM  :</strong> 3.34.24.0.17</p>
          <p><strong style={{ color: "#00ffff" }}>KELAS:</strong> IK-2A</p>
          <p style={{ marginTop: "20px", color: "#ccc", fontStyle: "italic", lineHeight: "1.5" }}>
            "Saya memiliki minat yang besar dalam bidang pengembangan web karena saya tertarik untuk mempelajari cara membuat situs web yang bermanfaat, interaktif, dan futuristik."
          </p>
        </div>
      </div>

      <div style={{ marginTop: "50px" }}>
        <Link href="/">
          <button
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
            style={{
              padding: "14px 30px",
              borderRadius: "4px",
              border: "1px solid #00ffff",
              fontSize: "14px",
              fontFamily: "'Orbitron', sans-serif",
              cursor: "pointer",
              background: "transparent",
              color: "#00ffff",
              fontWeight: "bold",
              letterSpacing: "2px",
              transition: "all 0.3s ease",
              boxShadow: "0 0 10px #00ffff, inset 0 0 5px #00ffff"
            }}
          >
            KEMBALI KE HOME
          </button>
        </Link>
      </div>

      <footer style={{
        marginTop: "40px",
        fontSize: "10px",
        fontFamily: "'Orbitron', sans-serif",
        color: "rgba(0, 255, 255, 0.3)",
        letterSpacing: "1px"
      }}>
        USER_ID: ARSYAD_017 // SECURED_CONNECTION
      </footer>
    </main>
  );
}