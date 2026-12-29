import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Fofoquers início">
          <span className="brand-mark">F</span>
          <span>fofoquers</span>
        </a>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="dot" /> OI, CHEGOU NO FOFOQUERS</div>
        <h1>fofoquers<span className="period">.</span></h1>
        <p className="intro">Muito melhor que o cartinha hehe</p>
      </section>

      <footer><span>FOFOQUERS © 2026</span><span>FEITO COM UM POUCO DE DEBOCHE.</span></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
