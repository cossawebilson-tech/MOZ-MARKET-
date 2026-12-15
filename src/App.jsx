import React from 'react';

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>MOZ <span>MARKET</span></h1>
        <button className="login">Entrar</button>
      </header>

      <main>
        <section className="hero">
          <p className="tag">O MERCADO DIGITAL DE MOÇAMBIQUE</p>

          <h2>
            Descobre. Compra. Vende. <span>Cresce.</span>
          </h2>

          <p>
            Encontra produtos, serviços, lojas e oportunidades
            num único lugar.
          </p>

          <div className="search">
            <input placeholder="O que procuras hoje?" />
            <button>Pesquisar</button>
          </div>
        </section>

        <section className="categories">
          <h2>Explora o MOZ MARKET</h2>

          <div className="cards">
            <article>🛍️<h3>Produtos</h3></article>
            <article>🛠️<h3>Serviços</h3></article>
            <article>🏪<h3>Lojas</h3></article>
            <article>💼<h3>Empregos</h3></article>
            <article>👨‍🔧<h3>Profissionais</h3></article>
          </div>
        </section>

        <section className="plans">
          <h2>Escolhe o teu plano</h2>

          <div className="plan-list">
            <article>
              <h3>Starter</h3>
              <strong>200 MT</strong>
              <p>Serviços essenciais</p>
            </article>

            <article>
              <h3>Pro</h3>
              <strong>350 MT</strong>
              <p>Mais funcionalidades</p>
            </article>

            <article>
              <h3>Premium</h3>
              <strong>500 MT</strong>
              <p>Todos os serviços desbloqueados</p>
            </article>
          </div>
        </section>
      </main>

      <footer>
        © 2026 MOZ MARKET — Feito em Moçambique 🇲🇿
      </footer>
    </div>
  );
}