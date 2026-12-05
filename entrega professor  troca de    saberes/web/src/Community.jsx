import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, MapPin, Plus, Search, Sparkles } from "lucide-react";
import { api } from "./api";
import RecommendationPanel from "./RecommendationPanel";

function ProfileFields() {
  return (
    <>
      <label>
        Nome completo
        <input name="name" required maxLength={100} autoComplete="name" />
      </label>
      <label>
        E-mail
        <input
          name="email"
          required
          type="email"
          maxLength={150}
          autoComplete="email"
        />
      </label>
      <div className="twocol">
        <label>
          Idade
          <input name="age" type="number" min={50} max={120} required />
        </label>
        <label>
          Cidade
          <input name="city" required maxLength={80} defaultValue="Aracaju" />
        </label>
      </div>
      <label>
        Um pouco sobre você
        <textarea name="bio" maxLength={500} rows={3} />
      </label>
    </>
  );
}

function SkillFields({ members }) {
  return (
    <>
      <label>
        Seu perfil
        <select name="memberId" required defaultValue="">
          <option value="">Selecione</option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Conhecimento
        <input name="name" required maxLength={100} />
      </label>
      <label>
        O que deseja fazer?
        <select name="type">
          <option value="TEACH">Quero ensinar</option>
          <option value="LEARN">Quero aprender</option>
        </select>
      </label>
      <label>
        Descrição
        <textarea name="description" maxLength={300} rows={3} />
      </label>
    </>
  );
}

export default function Community({ path }) {
  const [members, setMembers] = useState([]);
  const [skills, setSkills] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [requester, setRequester] = useState(sessionStorage.getItem("profile") || "");
  const [recipient, setRecipient] = useState(null);
  const [proposalError, setProposalError] = useState("");
  const [showMatches, setShowMatches] = useState(false);
  const dialog = useRef(null);
  const [notice, setNotice] = useState(() => {
    const saved = sessionStorage.getItem("community-notice");
    return saved || "";
  });
  const [loading, setLoading] = useState(path !== "/cadastro");
  const [loadError, setLoadError] = useState(false);
  const [busy, setBusy] = useState("");
  const [suggestion, setSuggestion] = useState(null);

  useEffect(() => {
    sessionStorage.removeItem("community-notice");
    if (path === "/cadastro") return;
    let current = true;
    Promise.all([api.users(), api.skills()])
      .then(([people, knowledge]) => {
        if (current) {
          setMembers(people);
          setSkills(knowledge);
        }
      })
      .catch(() => {
        if (current) setLoadError(true);
      })
      .finally(() => {
        if (current) setLoading(false);
      });
    return () => {
      current = false;
    };
  }, [path]);

  const byMember = useMemo(() => {
    const result = new Map();
    for (const item of skills) {
      if (!result.has(item.memberId)) result.set(item.memberId, []);
      result.get(item.memberId).push(item);
    }
    return result;
  }, [skills]);

  async function save(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setBusy("save");
    setNotice("");
    try {
      if (path === "/cadastro") {
        const created = await api.createUser({ ...values, age: Number(values.age) });
        sessionStorage.setItem("profile", String(created.id));
        if (new URLSearchParams(location.search).get("voltar") === "carrinho") {
          location.assign("/carrinho");
          return;
        }
      }
      else
        await api.createSkill({ ...values, memberId: Number(values.memberId) });
      sessionStorage.setItem(
        "community-notice",
        path === "/cadastro"
          ? "Perfil cadastrado."
          : "Conhecimento cadastrado.",
      );
      location.assign("/comunidade");
    } catch (error) {
      setNotice(error.message);
      setBusy("");
    }
  }

  function openProposal(person) {
    setRecipient(person);
    setProposalError("");
    dialog.current.showModal();
  }

  async function sendProposal(event) {
    event.preventDefault();
    const subject = new FormData(event.currentTarget).get("subject").trim();
    if (!subject) { setProposalError("Escreva sua proposta."); return; }
    setBusy("sending");
    try {
      await api.createExchange({requesterId:Number(requester), receiverId:recipient.id, subject});
      dialog.current.close();
      setRecipient(null);
      setNotice("Proposta enviada para " + recipient.name + ". Acompanhe em Minhas trocas.");
    } catch (error) { setProposalError(error.message); }
    finally { setBusy(""); }
  }

  async function suggest() {
    setShowMatches(true);
    setBusy("suggest");
    setSearch("");
    setFilter("");
    setNotice("");
    setSuggestion(null);
    try {
      const result = await api.recommend(requester);
      if (result.mode === "generative-ai") setSuggestion({text: result.recommendation});
    } catch { setNotice("A IA está indisponível. A comparação por conhecimento continua disponível."); }
    finally { setBusy(""); }
  }

  const status = (
    <>
      {loadError && (
        <p className="notice" role="alert">
          A comunidade está indisponível. Verifique a API e atualize a página.
        </p>
      )}
      {notice && (
        <p className="notice" role="status">
          {notice}
        </p>
      )}
    </>
  );
  if (path !== "/comunidade") {
    const profile = path === "/cadastro";
    return (
      <div className="wrap inner form-page">
        <a href="/comunidade" className="link">
          <ArrowLeft size={16} /> Comunidade
        </a>
        <h1>{profile ? "Crie seu perfil" : "Cadastrar conhecimento"}</h1>
        <p>
          {profile
            ? "Apresente-se às pessoas que vão aprender com você."
            : "Registre algo que você sabe ensinar ou gostaria de aprender."}
        </p>
        {status}
        {loading ? (
          <p>Carregando perfis…</p>
        ) : !profile && !members.length ? (
          <a href="/cadastro" className="primary">
            Criar um perfil
          </a>
        ) : (
          <form onSubmit={save}>
            {profile ? <ProfileFields /> : <SkillFields members={members} />}
            <button className="primary" disabled={Boolean(busy)}>
              {busy
                ? "Salvando…"
                : profile
                  ? "Criar perfil"
                  : "Salvar conhecimento"}
            </button>
          </form>
        )}
      </div>
    );
  }

  const term = search.trim().toLocaleLowerCase("pt-BR");
  const filtered = members.filter((p) => {
    const matches = (byMember.get(p.id) || []).filter(
      (s) => !filter || s.type === filter,
    );
    return (
      (!filter || matches.length > 0) &&
      [p.name, p.city, p.bio, ...matches.map((s) => s.name)]
        .join(" ")
        .toLocaleLowerCase("pt-BR")
        .includes(term)
    );
  });
  const wanted = (byMember.get(Number(requester)) || []).filter(s => s.type === "LEARN");
  const normalize = value => value.trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function match(person) {
    return (byMember.get(person.id) || []).find(s => s.type === "TEACH" && wanted.some(w => normalize(w.name) === normalize(s.name)));
  }
  const displayed = showMatches ? [...filtered].sort((a,b) => Number(Boolean(match(b))) - Number(Boolean(match(a)))) : filtered;
  return (
    <div className="wrap inner">
      <div className="community-head">
        <div>
          <p className="overline">Trocas em Sergipe</p>
          <h1>Conheça a comunidade</h1>
          <p>
            Encontre alguém pelo nome, pela cidade ou pelo que deseja aprender.
          </p>
        </div>
        <a className="outline" href="/conhecimentos/novo">
          <Plus size={17} /> Cadastrar conhecimento
        </a>
      </div>
      <div className="tools">
        <label>
          Buscar pessoas
          <div className="search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Nome, cidade ou conhecimento"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </label>
        <label>
          Mostrar perfis
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">Todos</option>
            <option value="TEACH">Quem quer ensinar</option>
            <option value="LEARN">Quem quer aprender</option>
          </select>
        </label>
        <label>
          Qual é o seu perfil?
          <select
            value={requester}
            disabled={Boolean(busy)}
            onChange={e => { setRequester(e.target.value); sessionStorage.setItem("profile", e.target.value); setSuggestion(null); setShowMatches(false); setNotice(""); }}
          >
            <option value="">Selecione seu perfil</option>
            {members.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="trade-tabs">{requester ?
        <button className="outline" disabled={Boolean(busy)} onClick={suggest}><Sparkles size={16}/>{busy === "suggest" ? "Buscando…" : "Encontrar quem pode me ensinar"}</button>
        : <p>Escolha seu perfil acima para propor uma troca. <a href="/cadastro">Criar perfil</a></p>}
        <a className="outline" href="/trocas">Minhas trocas</a></div>
      {showMatches && !members.some(p => p.id !== Number(requester) && match(p)) && <p>Nenhuma correspondência direta entre os conhecimentos cadastrados. Você pode explorar os perfis abaixo.</p>}
      <dialog className="proposal" ref={dialog} aria-labelledby="proposal-title" onCancel={e => {if (busy) e.preventDefault();}}>
        <form key={recipient?.id} onSubmit={sendProposal} onReset={() => dialog.current.close()}>
          <h2 id="proposal-title">Proposta para {recipient?.name}</h2>
          <label>O que você gostaria de ensinar ou aprender?<textarea autoFocus rows={4} name="subject" maxLength={120} required/></label>
          <small>Até 120 caracteres.</small>{proposalError && <p role="alert">{proposalError}</p>}
          <div className="trade-tabs"><button className="primary" disabled={Boolean(busy)}>Enviar proposta</button><button type="reset" className="outline" disabled={Boolean(busy)}>Cancelar</button></div>
        </form>
      </dialog>
      {status}
      {suggestion && (
        <div
          ref={(element) => {
            if (
              element &&
              document.activeElement?.dataset?.suggest === "true"
            ) {
              element.scrollIntoView({ block: "center" });
              element.focus({ preventScroll: true });
            }
          }}
          tabIndex={-1}
        >
          <RecommendationPanel
            text={suggestion.text}
            onClose={() => setSuggestion(null)}
          />
        </div>
      )}
      {loading ? (
        <p>Carregando comunidade…</p>
      ) : (
        !loadError &&
        !filtered.length && (
          <p>
            {members.length
              ? "Nenhum perfil corresponde à busca."
              : "A comunidade ainda não tem perfis."}{" "}
            {!members.length && <a href="/cadastro">Criar o primeiro perfil</a>}
          </p>
        )
      )}
      <div className="people-grid">
        {displayed.map((person) => (
          <article className="person-card" key={person.id}>
            <div className="avatar" aria-hidden="true">
              {person.name
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((n) => n[0])
                .join("")}
            </div>
            <h2>{person.name}</h2>
            <p className="meta">
              <MapPin size={15} />
              {person.city} · {person.age} anos
            </p>
            {person.bio && <p>{person.bio}</p>}
            <div className="tags">
              {(byMember.get(person.id) || []).map((s) => (
                <span key={s.id}>
                  {s.type === "TEACH" ? "Ensina" : "Quer aprender"} · {s.name}
                </span>
              ))}
            </div>
            <div className="card-actions">
              {Number(requester) === person.id ? <strong>Este é você</strong> :
                <div>{showMatches && match(person) && <p className="match-note">Você quer aprender {match(person).name}. {person.name} ensina esse conhecimento.</p>}
                <button className="primary" disabled={Boolean(busy) || !requester} onClick={() => openProposal(person)}>Propor troca</button></div>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
