import React, {useEffect, useState} from "react";
import {api} from "./api";

const labels = {PENDING:"Aguardando resposta", ACCEPTED:"Aceita", COMPLETED:"Concluída", CANCELLED:"Cancelada", DECLINED:"Recusada"};
export default function Exchanges() {
  const [profile, setProfile] = useState(sessionStorage.getItem("profile") || "");
  const [people, setPeople] = useState([]);
  const [items, setItems] = useState([]);
  const [received, setReceived] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  useEffect(() => { api.users().then(setPeople).catch(e => setError(e.message)); }, []);
  useEffect(() => {
    let current = true;
    setItems([]);
    if (!profile) {setLoading(false); return;}
    setLoading(true);
    api.exchanges(profile).then(data => {if (current) setItems(data);})
      .catch(e => {if (current) setError(e.message);})
      .finally(() => {if (current) setLoading(false);});
    return () => {current = false;};
  }, [profile]);
  async function respond(id, status) {
    setBusy(true); setError("");
    try {
      const result = await api.respond(id, status);
      setItems(old => old.map(item => item.id === id ? result : item));
    } catch(e) {setError(e.message);}
    finally {setBusy(false);}
  }
  const visible = items.filter(item => (received ? item.receiverId : item.requesterId) === Number(profile)).sort((a,b) => b.id-a.id);
  return <div className="wrap inner"><h1>Minhas trocas</h1>
    <label>Qual é o seu perfil?<select value={profile} disabled={busy} onChange={e => {setProfile(e.target.value); sessionStorage.setItem("profile", e.target.value);}}>
      <option value="">Escolha um perfil</option>{people.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
    <div className="trade-tabs">{[true,false].map(side => <button className={received===side?"primary":"outline"} key={String(side)} aria-pressed={received===side} onClick={() => setReceived(side)}>{side?"Recebidas":"Enviadas"}</button>)}</div>
    {error && <p role="alert">{error}</p>}
    {loading ? <p>Carregando trocas…</p> : profile && !visible.length && !error && <p>Nenhuma proposta {received?"recebida":"enviada"}.</p>}
    {visible.map(item => <article className="shop-box" key={item.id}><p className="overline">{labels[item.status] || item.status}</p>
      <h2>{received?"De "+item.requesterName:"Para "+item.receiverName}</h2><p>{item.subject}</p>
      {received && item.status==="PENDING" && <div className="trade-tabs"><button disabled={busy} className="primary" onClick={() => respond(item.id,"ACCEPTED")}>Aceitar proposta</button><button disabled={busy} className="outline" onClick={() => respond(item.id,"DECLINED")}>Recusar</button></div>}
    </article>)}<a href="/comunidade">Conhecer a comunidade</a>
  </div>;
}
