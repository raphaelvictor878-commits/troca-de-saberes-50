import React, { useEffect, useState } from "react";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { api } from "./api";

const currency = cents => (cents / 100).toLocaleString("pt-BR", {style:"currency", currency:"BRL"});
const details = {
  APOIADOR: "Para participantes. Inclui destaque no perfil, selo de apoiador e acesso antecipado a oficinas.",
  PARCEIRO: "Modalidade inicial para comércios, escolas e instituições que desejam divulgar serviços à comunidade."
};

export default function Shopping({cartPage}) {
  const [plans, setPlans] = useState([]);
  const [members, setMembers] = useState([]);
  const [profile, setProfile] = useState(sessionStorage.getItem("profile") || "");
  const [code, setCode] = useState(localStorage.getItem("cart-plan") || "");
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const selected = plans.find(p => p.code === code);
  useEffect(() => {
    Promise.all([api.plans(), cartPage ? api.users() : Promise.resolve([])])
      .then(([list, people]) => { setPlans(list); setMembers(people); })
      .catch(() => setError("Não foi possível carregar os dados. Confira se o backend está ligado e atualize a página."))
      .finally(() => setLoading(false));
  }, [cartPage]);

  function choose(plan) {
    localStorage.setItem("cart-plan", plan);
    location.assign("/carrinho");
  }
  function remove() {
    localStorage.removeItem("cart-plan");
    setCode("");
  }
  async function checkout(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    const key = "checkout-" + profile + "-" + code;
    try {
      let id = localStorage.getItem(key);
      if (!id) {
        id = crypto.randomUUID();
        localStorage.setItem(key, id);
      }
      const result = await api.checkout({requestId:id, memberId:Number(profile), plan:code});
      setReceipt(result);
      remove();
      localStorage.removeItem(key);
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }

  return <div className="wrap inner plans">
    <p className="overline">Troca de Saberes 50+</p>
    <h1>{cartPage ? "Meu carrinho" : "Planos e parcerias"}</h1>
    {error && <p className="notice" role="alert">{error}</p>}
    {loading ? <p>Carregando…</p> : !cartPage ? <>
      <p className="lead">Crie seu perfil gratuitamente ou escolha uma modalidade de apoio.</p>
      <p><a className="outline" href="/cadastro">Criar perfil gratuito</a></p>
      <div className="plan-grid">{plans.map(p => <article key={p.code}>
        <h2>{p.name}</h2><p className="plan-price">{currency(p.cents)} <small>/ mês</small></p>
        <p>{details[p.code]}</p><button className="primary" onClick={() => choose(p.code)}>Escolher {p.name} <ArrowRight size={16}/></button>
      </article>)}</div>
      <p>Plano anual e modalidade Colaborador têm valores e condições em definição.</p>
      <section className="other-support"><h2>Outras formas de participação</h2><p>O projeto também prevê inscrições avulsas em oficinas e anúncios de estabelecimentos da região.</p></section>
    </> : receipt ? <section className="shop-box" role="status">
      <h2>Pedido de demonstração registrado</h2><p>Plano {plans.find(p => p.code === receipt.plan)?.name} · {currency(receipt.totalCents)} por mês.</p>
      <p>Número do pedido<br/><strong>{receipt.number}</strong></p><p>Nenhum valor foi cobrado.</p><a href="/comunidade">Ir para a comunidade</a>
    </section> : selected ? <form className="shop-box" onSubmit={checkout}>
      <h2><ShoppingCart size={21}/> Resumo do pedido</h2><p>Plano {selected.name} · mensal</p>
      <button type="button" className="outline" disabled={busy} onClick={remove}>Remover plano</button>{" "}<a href="/planos">Alterar plano</a>
      <hr/><label>Perfil do participante<select required value={profile} disabled={busy} onChange={e => {setProfile(e.target.value); sessionStorage.setItem("profile", e.target.value);}}>
        <option value="">Selecione seu perfil</option>{members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}</select></label>
      <p>Primeira visita? <a href="/cadastro?voltar=carrinho">Cadastrar perfil e voltar ao carrinho</a></p>
      <p className="plan-price">Total mensal · {currency(selected.cents)}</p>
      <p>Compra de demonstração. O pedido será registrado sem cobrança ou renovação automática.</p>
      <button className="primary" disabled={busy}>{busy ? "Registrando…" : "Finalizar compra de demonstração"}</button>
    </form> : !error && <section className="shop-box"><h2>Seu carrinho está vazio</h2><a className="primary" href="/planos">Conhecer planos</a></section>}
  </div>;
}
