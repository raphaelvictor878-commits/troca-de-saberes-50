import React from "react";

export default function Plans() {
  return (
    <div className="wrap inner plans">
      <h1>Planos e parcerias</h1>
      <p className="lead">Conheça as formas de apoio previstas para o Troca de Saberes 50+. Os valores fazem parte da proposta do projeto. As contratações ainda não estão abertas.</p>
      <div className="plan-grid">
        <article>
          <h2>Apoiador</h2>
          <p className="plan-price">R$ 14,90 <small>/ mês</small></p>
          <p>Para quem participa da comunidade e deseja apoiar o projeto.</p>
          <ul>
            <li>Perfil em destaque e selo de apoiador.</li>
            <li>Acesso antecipado a oficinas online.</li>
            <li>Recursos extras no aplicativo.</li>
          </ul>
        </article>
        <article>
          <h2>Parceiro</h2>
          <p className="plan-price"><small>A partir de</small> R$ 149,90 <small>/ mês</small></p>
          <p>Para comércios, escolas, clínicas e instituições de Sergipe que desejam apoiar o projeto e divulgar produtos ou serviços ao público 50+.</p>
        </article>
      </div>
      <p className="plan-note"><strong>Plano anual e modalidade Colaborador.</strong> Preços e condições ainda em definição.</p>
      <section className="other-support">
        <h2>Outras formas de participação</h2>
        <h3>Oficinas online e recursos extras</h3>
        <p>A proposta prevê inscrições avulsas em eventos e cursos especiais, com uma comissão para a plataforma.</p>
        <h3>Anúncios e mídia local</h3>
        <p>Estabelecimentos da região poderão divulgar seus serviços em banners e anúncios patrocinados no site e no aplicativo.</p>
      </section>
    </div>
  );
}
