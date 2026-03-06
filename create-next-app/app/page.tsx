"use client";

import Link from "next/link";
import { MouseEvent } from "react";

export default function Home() {
  // Handler untuk efek Hover
  const handleMouseOver = (e: MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.boxShadow = "0 0 20px #00ffff, 0 0 40px #00ffff";
    target.style.transform = "scale(1.05)";
    target.style.background = "#00ffff";
    target.style.color = "#000";
  };

  const handleMouseOut = (e: MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget;
    target.style.boxShadow = "0 0 10px #00ffff, inset 0 0 10px #00ffff";
    target.style.transform = "scale(1)";
    target.style.background = "transparent";
    target.style.color = "#00ffff";
  };

  return (
    <main style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      textAlign: "center",
      // Background Cyberpunk: Gabungan gradasi dan noise/abu-abu gelap
      backgroundColor: "#050505",
      backgroundImage: `
        radial-gradient(circle at 50% 30%, #004d4d 0%, transparent 50%),
        radial-gradient(circle at 10% 90%, #0a0a2e 0%, transparent 40%)
      `,
      color: "#00ffff",
      fontFamily: "'Inter', sans-serif", // Font modern
      overflow: "hidden",
      position: "relative"
    }}>
      
      {/* Import Font Langsung (Bisa juga di layout.tsx) */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Inter:wght@300;600&display=swap');
        
        body {
          margin: 0;
          background: #000;
        }

        @keyframes floating {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
      `}</style>

      {/* Konten Utama */}
      <div style={{ animation: "floating 4s ease-in-out infinite", zIndex: 1 }}>
        <h1 style={{
          fontSize: "4rem",
          fontWeight: "700",
          fontFamily: "'Orbitron', sans-serif", // Font Futuristik
          marginBottom: "15px",
          letterSpacing: "4px",
          textShadow: "0 0 10px #00ffff, 0 0 20px #00ffff",
          background: "linear-gradient(to bottom, #fff, #00ffff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          DA'I ARSYAD
        </h1>

        <p style={{
          fontSize: "1.1rem",
          maxWidth: "500px",
          lineHeight: "1.6",
          color: "#88ffff",
          textShadow: "0 0 5px #004d4d",
          fontFamily: "'Inter', sans-serif",
          fontWeight: "300",
          letterSpacing: "1px"
        }}>
          Crafting digital experiences with <span style={{ fontWeight: "600", color: "#fff" }}>Next.js</span>. 
          Tugas Praktikum Pemrograman Web II.
        </p>

        <div style={{ marginTop: "50px" }}>
          <Link href="/profile">
            <button
              onMouseOver={handleMouseOver}
              onMouseOut={handleMouseOut}
              style={{
                padding: "16px 40px",
                fontSize: "14px",
                fontFamily: "'Orbitron', sans-serif",
                border: "1px solid #00ffff",
                borderRadius: "4px", // Kotak tajam lebih terasa "tech"
                background: "transparent",
                color: "#00ffff",
                cursor: "pointer",
                fontWeight: "bold",
                letterSpacing: "3px",
                boxShadow: "0 0 10px #00ffff, inset 0 0 10px #00ffff",
                transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              }}
            >
              ENTER PROFILE
            </button>
          </Link>
        </div>
      </div>

      {/* Efek Garis Dekoratif */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundImage: "linear-gradient(rgba(0, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.03) 1px, transparent 1px)",
        backgroundSize: "50px 50px",
        pointerEvents: "none"
      }} />

      <footer style={{
        position: "absolute",
        bottom: "30px",
        fontSize: "11px",
        fontFamily: "'Orbitron', sans-serif",
        color: "rgba(0, 255, 255, 0.5)",
        letterSpacing: "2px"
      }}>
        SYSTEM VERSION 2.0.26 // LOGGED IN AS ARSYAD
      </footer>
    </main>
  );
}