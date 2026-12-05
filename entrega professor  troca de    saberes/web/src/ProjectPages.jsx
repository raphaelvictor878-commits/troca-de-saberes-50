import React from "react";
import { ArrowRight, Download, Sprout, Search, Handshake } from "lucide-react";

const documents = [
  [
    "Canvas do MVP",
    "canvas.pdf",
    "PDF",
    "Público, proposta, jornada de troca e métricas do piloto.",
  ],
  [
    "Roadmap do produto",
    "roadmap.pdf",
    "PDF",
    "Objetivos e entregas previstos em três etapas.",
  ],
  [
    "Planejamento da IA",
    "planejamento-ia.docx",
    "Word",
    "Entradas, recomendações, cuidados e critérios de avaliação.",
  ],
  [
    "Política de governança",
    "governanca.docx",
    "Word",
    "Responsabilidades, decisões e uso dos dados.",
  ],
  [
    "Pitch de 10 minutos",
    "pitch.pptx",
    "PowerPoint",
    "Apresentação da proposta, viabilidade e próximos passos.",
  ],
  [
    "Landing page original",
    "landing-original.html",
    "HTML",
    "Protótipo inicial. Ana Silva e Carlos Souza são nomes ilustrativos usados para representar funções de liderança.",
  ],
];

export function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <p className="overline">Comunidade 50+ de Sergipe</p>
          <h1>
            O que você gostaria de <em>ensinar?</em>
          </h1>
          <p className="lead">
            Pode ser um ponto de bordado, uma receita de família ou um jeito
            mais fácil de usar o celular. Encontre alguém por perto para
            aprender com você.
          </p>
          <div className="actions">
            <a href="/comunidade" className="primary">
              Conhecer a comunidade <ArrowRight size={18} />
            </a>
            <a className="link" href="/cadastro">
              Criar meu perfil
            </a>
          </div>
        </div>
        <figure className="sampler">
          <img
            src="/cajueiro.webp"
            width="846"
            height="729"
            alt="Desenho de um ramo de cajueiro em ponto cruz, com folhas verdes e dois cajus."
          />
          <figcaption>
            <span>Bordado em ponto cruz</span>
            <i>Ramo de cajueiro</i>
          </figcaption>
        </figure>
      </section>
      <section className="how">
        <div className="wrap">
          <h2>Como começa uma troca</h2>
          <div className="steps">
            {[
              [
                Sprout,
                "Conte o que você sabe",
                "Crie um perfil e registre as habilidades que você quer ensinar ou aprender.",
              ],
              [
                Search,
                "Encontre uma pessoa",
                "Procure por nome, cidade ou conhecimento. As sugestões ajudam a descobrir afinidades.",
              ],
              [
                Handshake,
                "Proponha a troca",
                "Na comunidade, escolha seu perfil e envie uma proposta pelo cartão da outra pessoa.",
              ],
            ].map(([Icon, title, body]) => (
              <article key={title}>
                <Icon size={25} />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap about-strip">
        <div>
          <h2>Quem está por trás do projeto</h2>
          <p>
            Conheça a equipe de ADS da UNINASSAU Aracaju e o plano de
            desenvolvimento da comunidade.
          </p>
        </div>
        <a className="link" href="/projeto">
          Sobre o projeto <ArrowRight size={17} />
        </a>
      </section>
    </>
  );
}

export function Project() {
  return (
    <div className="wrap inner">
      <p className="overline">UNINASSAU Aracaju · 4º período de ADS</p>
      <h1>O projeto</h1>
      <p className="lead">
        Uma comunidade para pessoas com 50 anos ou mais em Sergipe encontrarem
        quem possa ensinar o que elas querem aprender.
      </p>
      <div className="project-layout">
        <nav className="section-index" aria-label="Nesta página">
          {[
            ["proposta", "A proposta"],
            ["etapas", "Etapas do produto"],
            ["sugestoes", "Sugestões de conexão"],
            ["equipe", "Equipe e governança"],
            ["documentos", "Documentos"],
          ].map(([id, t]) => (
            <a href={"#" + id} key={id}>
              {t}
            </a>
          ))}
        </nav>
        <div className="project-body">
          <section id="proposta">
            <h2>A proposta</h2>
            <p>
              Quem faz doces caseiros pode querer aprender informática. Quem
              domina o computador pode ter interesse em culinária regional. O
              cadastro reúne esses dois lados de cada perfil e a comunidade
              permite encontrar parceiros de troca.
            </p>
            <p>
              O Canvas propõe acompanhar cadastros, conexões, trocas realizadas
              e avaliações. O piloto previsto no planejamento serve para saber
              se uma sugestão na tela se transforma em aprendizado entre
              pessoas.
            </p>
          </section>
          <section id="etapas">
            <h2>Etapas do produto</h2>
            <dl className="timeline">
              <dt>0 a 3 meses · Primeira versão</dt>
              <dd>
                Cadastro, perfis, busca, propostas de troca e testes com um
                grupo piloto.
              </dd>
              <dt>3 a 6 meses · Expansão prevista</dt>
              <dd>
                Melhorias de usabilidade, mensagens, notificações, avaliações e
                parcerias com centros de convivência, CRAS e organizações
                locais.
              </dd>
              <dt>6 a 12 meses · Integração e parcerias</dt>
              <dd>
                O plano prevê recomendações inteligentes, integração com
                parceiros, oficinas e divulgação pelo estado. A recomendação já
                pode ser experimentada no site.
              </dd>
            </dl>
          </section>
          <section id="sugestoes">
            <h2>Como funcionam as sugestões</h2>
            <p>
              O botão <strong>Sugestões</strong> consulta os conhecimentos dos
              perfis e pede a um modelo de IA que explique por que duas pessoas
              poderiam aprender juntas. A pessoa decide se deseja enviar a
              proposta.
            </p>
            <p>
              Hoje, o serviço usa nome, cidade e habilidades. Histórico de
              trocas, avaliações e preferências adicionais aparecem no
              planejamento de evolução.
            </p>
            <a className="link" href="/comunidade">
              Ver a comunidade <ArrowRight size={16} />
            </a>
          </section>
          <section id="equipe">
            <h2>Equipe e governança</h2>
            <p>
              Victor Raphael do Carmo Lima, Maria Eduarda Silva Oliveira e Luiz
              Eduardo Santos da Silva desenvolvem o projeto no curso de Análise
              e Desenvolvimento de Sistemas.
            </p>
            <p>
              A política prevê registrar decisões, coletar apenas os dados
              necessários e revisar riscos a cada etapa. Também propõe um comitê
              com equipe, parceiros e representantes do público 50+. A versão
              acadêmica é demonstrada com perfis fictícios.
            </p>
          </section>
          <section id="documentos">
            <h2>Documentos do projeto</h2>
            <div className="docs">
              {documents.map(([name, file, format, detail]) => (
                <a key={file} href={"/materiais/" + file} download>
                  <div>
                    <strong>{name}</strong>
                    <p>{detail}</p>
                  </div>
                  <span>
                    {format} <Download size={17} />
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
