import React from "react";
import { ArrowUpRight, BookOpen, UserPlus } from "lucide-react";
import Shopping from "./Shopping";
import Exchanges from "./Exchanges";
import Community from "./Community";
import { Home, Project } from "./ProjectPages";

const path = location.pathname.replace(/\/+$/, "") || "/";
const pages = {
  "/": "Início",
  "/comunidade": "Comunidade",
  "/cadastro": "Criar perfil",
  "/conhecimentos/novo": "Cadastrar conhecimento",
  "/planos": "Planos",
  "/carrinho": "Carrinho",
  "/trocas": "Minhas trocas",
  "/projeto": "O projeto",
};
const communityPaths = ["/comunidade", "/cadastro", "/conhecimentos/novo"];

export default function App() {
  const page = pages[path] || "Página não encontrada";
  document.title = page + " · Troca de Saberes 50+";
  return (
    <div className="shell">
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="site-header">
        <div className="bar">
          <a className="wordmark" href="/">
            <BookOpen aria-hidden="true" />
            Troca de Saberes <b>50+</b>
          </a>
          <nav aria-label="Menu principal">
            {["/", "/comunidade", "/trocas", "/planos", "/carrinho", "/projeto"].map((url) => (
              <a
                key={url}
                href={url}
                aria-current={path === url ? "page" : undefined}
              >
                {pages[url]}
              </a>
            ))}
          </nav>
          <a className="primary signup" href="/cadastro">
            <UserPlus size={18} /> Criar perfil
          </a>
        </div>
      </header>
      <main id="conteudo">
        {path === "/" ? (
          <Home />
        ) : path === "/trocas" ? <Exchanges/> : path === "/planos" || path === "/carrinho" ? (
          <Shopping cartPage={path === "/carrinho"}/>
        ) : path === "/projeto" ? (
          <Project />
        ) : communityPaths.includes(path) ? (
          <Community path={path} />
        ) : (
          <div className="wrap inner">
            <h1>Página não encontrada</h1>
            <a href="/">Voltar ao início</a>
          </div>
        )}
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>
            Troca de Saberes <b>50+</b>
          </span>
          <span>UNINASSAU Aracaju · ADS</span>
          <a href="/projeto#documentos">
            Documentos do projeto <ArrowUpRight size={16} />
          </a>
        </div>
      </footer>
    </div>
  );
}
