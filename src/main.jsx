import React from 'react';
import { createRoot } from 'react-dom/client';
import { Sparkles, Heart, BookOpen, Users, ArrowRight } from 'lucide-react';
import './style.css';

function App() {
  return <main className="page">
    <nav className="nav"><a className="brand" href="#top"><span className="brand-icon"><Sparkles size={19}/></span> fofoquers<span className="dot">.</span></a><span className="nav-note">feito para compartilhar histórias</span></nav>
    <section className="hero" id="top">
      <div className="eyebrow"><span className="pulse"/> UM UNIVERSO DE HISTÓRIAS</div>
      <h1>Bem-vindo ao<br/><span>Fofoquers.</span></h1>
      <p className="intro">Um lugar para descobrir, guardar e compartilhar pequenas grandes histórias. Estamos preparando tudo por aqui.</p>
      <a className="cta" href="#sobre">Conhecer o projeto <ArrowRight size={17}/></a>
      <div className="decor decor-one"><Heart size={25}/></div><div className="decor decor-two"><Sparkles size={26}/></div>
    </section>
    <section className="cards" id="sobre">
      <article className="card"><div className="card-icon pink"><BookOpen size={22}/></div><h2>Histórias</h2><p>Um espaço para explorar conteúdos e descobrir novidades.</p></article>
      <article className="card"><div className="card-icon purple"><Heart size={22}/></div><h2>Coleção</h2><p>Guarde seus favoritos e monte uma coleção com a sua cara.</p></article>
      <article className="card"><div className="card-icon blue"><Users size={22}/></div><h2>Comunidade</h2><p>Um cantinho para compartilhar essa experiência com outras pessoas.</p></article>
    </section>
    <footer>FOFOQUERS <span>•</span> um projeto independente e em construção</footer>
  </main>
}

createRoot(document.getElementById('root')).render(<App />);
