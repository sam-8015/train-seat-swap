"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [pnr, setPnr] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pnr.length >= 10) {
      // Navigate to dashboard with PNR
      router.push(`/dashboard?pnr=${pnr}`);
    }
  };

  return (
    <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="card-3d" style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
          <span className="text-gradient">Train Seat</span> Swap
        </h1>
        <p style={{ color: 'var(--color-muted-pink)', marginBottom: '2rem', lineHeight: '1.5' }}>
          Traveling with friends in different coaches? Enter your PNR to find passengers willing to swap seats.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <input
            type="text"
            className="input-3d"
            placeholder="Enter 10-digit PNR"
            value={pnr}
            onChange={(e) => setPnr(e.target.value.replace(/\D/g, '').slice(0, 10))}
            pattern="\d{10}"
            required
          />
          <button type="submit" className="btn-3d" disabled={pnr.length < 10}>
            Find Journey Details
          </button>
        </form>
      </div>
      
      <footer style={{ marginTop: '3rem', color: 'var(--color-slate)', fontSize: '0.9rem' }}>
        Privacy-First: PNR shared only upon mutual agreement.
      </footer>
    </main>
  );
}
