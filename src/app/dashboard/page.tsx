"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, Suspense, useRef } from "react";

// Mock Data Type
type TicketDetails = {
  pnr: string;
  trainName: string;
  trainNo: string;
  boarding: string;
  destination: string;
  passengers: Array<{ name: string, coach: string, seat: number, berth: string }>;
}

function DashboardContent() {
  const searchParams = useSearchParams();
  const pnr = searchParams.get('pnr');
  const router = useRouter();

  const [ticket, setTicket] = useState<TicketDetails | null>(null);
  const [loading, setLoading] = useState(true);

  // Swap State
  const [targetCoach, setTargetCoach] = useState("");
  const [requestSent, setRequestSent] = useState(false);
  const [matchFound, setMatchFound] = useState(false);
  const [searchTimeout, setSearchTimeout] = useState(false);
  
  // Chat State
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{sender: string, text: string}[]>([
    { sender: "system", text: "You are now connected with the passenger in " }
  ]);
  const [chatInput, setChatInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pnr) {
      router.push('/');
      return;
    }

    setTimeout(() => {
      setTicket({
        pnr: pnr,
        trainName: "RAJdhani Express",
        trainNo: "12345",
        boarding: "Bhubaneswar (BBS)",
        destination: "New Delhi (NDLS)",
        passengers: [
          { name: "Passenger 1", coach: "S1", seat: 24, berth: "Upper" },
          { name: "Passenger 2", coach: "S5", seat: 12, berth: "Lower" },
        ]
      });
      setLoading(false);
    }, 1000);
  }, [pnr, router]);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, chatOpen]);

  const handleSwapRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestSent(true);
    setSearchTimeout(false);
    setMatchFound(false);
    
    // Mock Match Finding
    setTimeout(() => {
      // For demonstration: If target coach includes "0" (e.g. S0), simulate failure
      if (targetCoach.includes("0")) {
        setSearchTimeout(true);
      } else {
        setMatchFound(true);
      }
    }, 3000);
  }

  const handleAccept = () => {
    setMatchFound(false);
    setChatOpen(true);
    setMessages([
      { sender: "system", text: `You are now securely connected with the passenger in ${targetCoach}. Your PNR is visible to them.` },
      { sender: "other", text: `Hi! I'm currently in ${targetCoach}. Let's meet near the pantry car to swap seats.` }
    ]);
  }

  const handleDecline = () => {
    setMatchFound(false);
    setRequestSent(false);
  }

  const handleCancelSearch = () => {
    setRequestSent(false);
    setSearchTimeout(false);
    setTargetCoach("");
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    setMessages(prev => [...prev, { sender: "me", text: chatInput }]);
    setChatInput("");
    
    // Mock reply
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: "other", text: "Got it, coming there now!" }]);
    }, 2000);
  }

  if (loading) {
    return <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <div style={{ color: 'var(--color-pink)', fontSize: '1.5rem' }}>Loading Ticket Details...</div>
    </main>;
  }

  if (chatOpen) {
    return (
      <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', height: '100vh', width: '100%' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem' }}><span className="text-gradient">Chat</span> with {targetCoach}</h2>
          <button className="btn-3d" onClick={() => setChatOpen(false)} style={{ padding: '8px 16px', fontSize: '0.9rem' }}>End Chat</button>
        </header>

        <section className="card-3d" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '1rem' }}>
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                alignSelf: msg.sender === 'system' ? 'center' : (msg.sender === 'me' ? 'flex-end' : 'flex-start'),
                background: msg.sender === 'system' ? 'transparent' : (msg.sender === 'me' ? 'var(--color-pink)' : 'var(--color-slate)'),
                color: msg.sender === 'system' ? 'var(--color-muted-pink)' : (msg.sender === 'me' ? 'var(--color-dark)' : 'var(--color-light-pink)'),
                padding: msg.sender === 'system' ? '0' : '12px 16px',
                borderRadius: '12px',
                maxWidth: '80%',
                fontSize: msg.sender === 'system' ? '0.85rem' : '1rem',
                textAlign: msg.sender === 'system' ? 'center' : 'left',
                border: msg.sender === 'system' ? 'none' : '1px solid rgba(0,0,0,0.1)'
              }}>
                {msg.text}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          
          <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <input 
              type="text" 
              className="input-3d" 
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              placeholder="Type a message..."
              style={{ flex: 1, padding: '12px', borderRadius: '24px' }}
            />
            <button type="submit" className="btn-3d" style={{ borderRadius: '24px', padding: '12px 24px' }}>Send</button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%' }}>
      
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.5rem' }}><span className="text-gradient">PNR:</span> {ticket?.pnr}</h2>
        <button className="btn-3d" onClick={() => router.push('/')} style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Back</button>
      </header>

      <section className="card-3d">
        <h3 style={{ marginBottom: '1rem', color: 'var(--color-pink)' }}>Journey Details</h3>
        <p style={{ marginBottom: '0.5rem' }}><strong>Train:</strong> {ticket?.trainNo} - {ticket?.trainName}</p>
        <p><strong>Route:</strong> {ticket?.boarding} &rarr; {ticket?.destination}</p>
        
        <div style={{ marginTop: '1.5rem' }}>
          <h4 style={{ marginBottom: '1rem', color: 'var(--color-muted-pink)' }}>Passengers</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {ticket?.passengers.map((p, i) => (
              <li key={i} style={{ background: 'var(--color-dark)', padding: '16px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: 'inset 2px 2px 5px rgba(0,0,0,0.5)' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{p.name}</span>
                <span style={{ fontSize: '1.1rem' }}><strong style={{ color: 'var(--color-light-pink)' }}>{p.coach}</strong> / {p.seat} <span style={{ fontSize: '0.9rem', color: 'var(--color-muted-pink)' }}>({p.berth})</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {!requestSent ? (
        <section className="card-3d" style={{ background: 'var(--color-dark)', borderColor: 'var(--color-pink)' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--color-light-pink)' }}>Request a Seat Swap</h3>
          <p style={{ color: 'var(--color-muted-pink)', marginBottom: '1.5rem' }}>Select the target coach you want to move to. (Tip: Enter 'S0' to simulate a "No Match Found" state)</p>
          <form onSubmit={handleSwapRequest} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 200px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-muted-pink)' }}>Target Coach</label>
              <input 
                type="text" 
                className="input-3d" 
                placeholder="e.g. S5"
                value={targetCoach}
                onChange={e => setTargetCoach(e.target.value.toUpperCase())}
                required
              />
            </div>
            <button type="submit" className="btn-3d" style={{ flex: '0 0 auto' }}>Search Matches</button>
          </form>
        </section>
      ) : (
        <section className="card-3d" style={{ textAlign: 'center', background: 'var(--color-dark)', minHeight: '250px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {!matchFound && !searchTimeout ? (
            <div style={{ padding: '2rem' }}>
              <div className="spinner" style={{ 
                width: '40px', height: '40px', border: '4px solid var(--color-slate)', 
                borderTopColor: 'var(--color-pink)', borderRadius: '50%', 
                margin: '0 auto 1.5rem auto', animation: 'spin 1s linear infinite' 
              }}></div>
              <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
              <h3 style={{ color: 'var(--color-muted-pink)' }}>Searching for passengers in {targetCoach} looking for a swap...</h3>
              <button onClick={handleCancelSearch} style={{ marginTop: '2rem', background: 'transparent', color: 'var(--color-muted-pink)', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Cancel Search</button>
            </div>
          ) : searchTimeout ? (
            <div style={{ padding: '2rem', background: 'var(--color-slate)', borderRadius: '16px', border: '2px solid rgba(194, 151, 184, 0.5)' }}>
              <h3 style={{ color: 'var(--color-light-pink)', marginBottom: '1rem', fontSize: '1.5rem' }}>No Matches Yet</h3>
              <p style={{ marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.5', color: 'var(--color-muted-pink)' }}>
                We couldn't find anyone in <strong>{targetCoach}</strong> looking for a swap at this moment. You can keep this request active or try a different coach.
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn-3d" onClick={() => { setSearchTimeout(false); setRequestSent(false); }} style={{ flex: 1, minWidth: '150px' }}>Change Request</button>
                <button className="btn-3d" onClick={() => { setSearchTimeout(false); }} style={{ flex: 1, minWidth: '150px', background: 'var(--color-slate)', color: 'var(--color-light-pink)', border: '1px solid var(--color-muted-pink)' }}>Keep Searching</button>
              </div>
            </div>
          ) : (
            <div style={{ padding: '2rem', background: 'var(--color-slate)', borderRadius: '16px', border: '2px solid var(--color-pink)', boxShadow: '0 10px 20px rgba(0,0,0,0.5)' }}>
              <h3 style={{ color: 'var(--color-light-pink)', marginBottom: '1rem', fontSize: '1.5rem' }}>Match Found!</h3>
              <p style={{ marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.5' }}>
                Someone in <strong>{targetCoach}</strong> wants to move to your current coach.
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn-3d" onClick={handleAccept} style={{ flex: 1, minWidth: '150px' }}>Accept Swap</button>
                <button className="btn-3d" onClick={handleDecline} style={{ flex: 1, minWidth: '150px', background: 'var(--color-slate)', color: 'var(--color-light-pink)', border: '1px solid var(--color-muted-pink)' }}>Decline</button>
              </div>
            </div>
          )}
        </section>
      )}

    </main>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-pink)' }}>Loading...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
