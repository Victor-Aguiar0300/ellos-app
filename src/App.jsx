import React, { useState, useMemo } from "react";

/* ============================================================
   ELLOS — Demo funcional (Fase 2)
   • Identidade da marca: verde #013D24 + dourado #A99853, símbolo de nós entrelaçados.
   • Triagem ao vivo (GDS-15 / Mini-Cog) → encaminhamento aparece na UBS em tempo real.
   • Recomendação clínica gerada por IA (demo) no encaminhamento.
   • Bateria multidimensional com permissão por perfil. Piloto DF.
   ============================================================ */

const C = {
  ink: "#16231f", paper: "#F4F1E8", unit: "#013D24", unitSoft: "#0A5536",
  ouro: "#A99853", ouroDk: "#857634", seiva: "#1F8A5B",
  alertHi: "#C23B3B", alertMid: "#C99020",
  line: "#DED7C6", white: "#FFFFFF", mute: "#6A726E", lock: "#9A958A",
};
const FD = "'Archivo','Arial Narrow',sans-serif";
const FB = "'Inter',system-ui,sans-serif";

/* ---------- Logo oficial da marca (imagem enviada) ---------- */
const LOGO_SRC = "data:image/jpeg;base64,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";
function Logo({ height = 30 }) {
  return <img src={LOGO_SRC} alt="ellos" style={{ height, display: "block" }} />;
}

const PERFIS = {
  acs: { nome: "Agente Comunitário", pode: ["gds15", "minicog", "ucla"] },
  enf: { nome: "Enfermeiro(a)", pode: ["gds15", "minicog", "ucla", "moca"] },
};

const INSTRUMENTOS = {
  gds15: { nome: "GDS-15", dim: "Depressão", tempo: "5–7 min", cor: C.unit, exec: true, quem: "ACS, técnico de enfermagem, enfermeiro" },
  minicog: { nome: "Mini-Cog", dim: "Declínio cognitivo (rápido)", tempo: "~3 min", cor: C.seiva, exec: true, quem: "Todos os profissionais, com treino básico" },
  ucla: { nome: "Escala UCLA", dim: "Solidão / isolamento", tempo: "3–5 min", cor: C.ouroDk, exec: false, quem: "ACS, equipe de saúde" },
  moca: { nome: "MoCA", dim: "Cognição (detalhado)", tempo: "10–15 min", cor: "#7A5EA6", exec: false, requerTreino: true, quem: "Profissional com certificação MoCA" },
};

const GDS15 = [
  { q: "Você está satisfeito(a) com sua vida?", scoredYes: false },
  { q: "Abandonou muitos de seus interesses e atividades?", scoredYes: true },
  { q: "Sente que sua vida está vazia?", scoredYes: true },
  { q: "Sente-se aborrecido(a) com frequência?", scoredYes: true },
  { q: "Está de bom humor na maior parte do tempo?", scoredYes: false },
  { q: "Teme que algo de ruim vá lhe acontecer?", scoredYes: true },
  { q: "Sente-se feliz na maior parte do tempo?", scoredYes: false },
  { q: "Sente-se desamparado(a) com frequência?", scoredYes: true },
  { q: "Prefere ficar em casa a sair e fazer coisas novas?", scoredYes: true },
  { q: "Acha que tem mais problemas de memória que outras pessoas?", scoredYes: true },
  { q: "Acha que é maravilhoso estar vivo(a) agora?", scoredYes: false },
  { q: "Sente-se inútil ou sem valor do jeito que está?", scoredYes: true },
  { q: "Sente-se cheio(a) de energia?", scoredYes: false },
  { q: "Sente que sua situação não tem saída?", scoredYes: true },
  { q: "Acha que a maioria das pessoas está melhor que você?", scoredYes: true },
];
const gdsRisk = (s) =>
  s <= 4 ? { tier: "baixo", label: "Sem indício de depressão", color: C.seiva }
  : s <= 9 ? { tier: "moderado", label: "Indício de depressão leve a moderada", color: C.alertMid }
  : { tier: "alto", label: "Indício de depressão grave", color: C.alertHi };

const MINICOG_PALAVRAS = ["Banana", "Nascer do sol", "Cadeira"];

/* ---- Recomendação clínica simulada (demo) ----
   Em produção isto seria gerado pela API da Claude via um backend seguro.
   Aqui devolvemos um texto coerente conforme instrumento + risco + caso. */
function recomendacaoSimulada({ instNome, score, tier }, alvo) {
  const nome = (alvo.nome || "").split(" ")[0] || "a pessoa";
  if (instNome === "Mini-Cog") {
    if (tier === "alto")
      return `Resultado do Mini-Cog sugere possível declínio cognitivo em ${nome}. Priorizar agendamento de avaliação cognitiva mais detalhada (MoCA) com profissional capacitado na UBS e investigar causas reversíveis. Orientar a família sobre rotina e segurança no domicílio até a consulta.`;
    if (tier === "moderado")
      return `O Mini-Cog indica sinais que merecem atenção em ${nome}. Recomenda-se reavaliação em consulta de enfermagem na UBS e aplicação de instrumento cognitivo complementar, observando o contexto descrito pelo agente. Acompanhar a evolução nas próximas visitas.`;
    return `Triagem sem sinais de declínio no momento. Manter acompanhamento de rotina e reaplicar o instrumento em caso de mudança no quadro relatado pela família ou pelo agente.`;
  }
  // GDS-15
  if (tier === "alto")
    return `Escore ${score} no GDS-15 indica risco elevado de depressão em ${nome}. Priorizar avaliação médica/psicológica na UBS em caráter prioritário e, conforme protocolo, articular matriciamento com o CAPS de referência. Considerar o contexto relatado ("${alvo.obs}") e investigar ativamente risco e rede de apoio familiar.`;
  if (tier === "moderado")
    return `Escore ${score} no GDS-15 sugere sintomas depressivos leves a moderados em ${nome}. Recomenda-se agendar avaliação na equipe de saúde da família e oferecer escuta qualificada, levando em conta a observação do agente ("${alvo.obs}"). Reavaliar em acompanhamento programado.`;
  return `Escore dentro da faixa de baixo risco. Reforçar ações de promoção de saúde e vínculo comunitário, mantendo acompanhamento de rotina e atenção a sinais de isolamento nas próximas visitas.`;
}

const SEED = [
  { id: "i1", nome: "Maria Souza", idade: 72, micro: "Ceilândia · Microárea 3", inst: "GDS-15", score: 11, tier: "alto", ts: "Há 2 dias", obs: "Mora sozinha. Insônia." },
  { id: "i2", nome: "João Pereira", idade: 68, micro: "Ceilândia · Microárea 1", inst: "GDS-15", score: 7, tier: "moderado", ts: "Há 4 dias", obs: "Viúvo recente." },
  { id: "i3", nome: "Antônio Lima", idade: 81, micro: "Sol Nascente · Microárea 5", inst: "Mini-Cog", score: 2, tier: "moderado", ts: "Há 1 semana", obs: "Filha acompanha." },
];
const FILA = [
  { id: "v1", nome: "Benedita Alves", idade: 76, micro: "Ceilândia · Microárea 3", obs: "Diabética. Primeira triagem." },
  { id: "v2", nome: "Sebastião Rocha", idade: 70, micro: "Sol Nascente · Microárea 5", obs: "Hipertenso." },
];

export default function Ellos() {
  const [mode, setMode] = useState("split");
  const [perfil, setPerfil] = useState("acs");
  const [registros, setRegistros] = useState(SEED);
  const [flash, setFlash] = useState(null);

  function registrar(idoso, instNome, score, tier, recomendacao) {
    const novo = { id: "n" + Date.now(), nome: idoso.nome, idade: idoso.idade, micro: idoso.micro,
      inst: instNome, score, tier, ts: "Agora", obs: idoso.obs, recomendacao, novo: true };
    setRegistros((p) => [novo, ...p]);
    setFlash(novo.id);
    setTimeout(() => setFlash(null), 4000);
  }

  return (
    <div style={{ fontFamily: FB, color: C.ink, background: "#EAE6DA", minHeight: "100vh" }}>
      <Fonts />
      <TopBar mode={mode} setMode={setMode} perfil={perfil} setPerfil={setPerfil} />
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {(mode === "split" || mode === "acs") && (
          <div style={{ flex: 1, minWidth: 340 }}><ACSApp perfil={perfil} onRegistrar={registrar} /></div>
        )}
        {mode === "split" && <Bridge />}
        {(mode === "split" || mode === "ubs") && (
          <div style={{ flex: 1.1, minWidth: 360 }}><UBSPanel dados={registros} flash={flash} /></div>
        )}
      </div>
    </div>
  );
}

function TopBar({ mode, setMode, perfil, setPerfil }) {
  const Tab = ({ id, label }) => (
    <button onClick={() => setMode(id)} style={{
      background: mode === id ? C.white : "transparent", color: mode === id ? C.unit : "rgba(255,255,255,.85)",
      border: "none", padding: "8px 14px", borderRadius: 999, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>{label}</button>
  );
  return (
    <header style={{ background: C.unit, padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ background: C.white, borderRadius: 12, padding: "8px 12px", display: "grid", placeItems: "center" }}><Logo height={30} /></div>
        <div style={{ color: "rgba(255,255,255,.7)", fontSize: 11, maxWidth: 150, lineHeight: 1.3 }}>triagem de saúde mental · atenção primária · DF</div>
      </div>
      <div style={{ display: "flex", gap: 4, background: "rgba(255,255,255,.14)", padding: 4, borderRadius: 999 }}>
        <Tab id="split" label="Completa" /><Tab id="acs" label="Agente" /><Tab id="ubs" label="UBS" />
      </div>
    </header>
  );
}

function Bridge() {
  return (
    <div style={{ width: 52, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#EAE6DA" }}>
      <div style={{ writingMode: "vertical-rl", color: C.mute, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>encaminha</div>
      <div style={{ fontSize: 24, color: C.seiva }}>→</div>
    </div>
  );
}

/* ============================================================ ACS ============ */
function ACSApp({ perfil, onRegistrar }) {
  const [stage, setStage] = useState("lista");
  const [alvo, setAlvo] = useState(null);
  const [resultado, setResultado] = useState(null);

  function concluir(instNome, score, tier, label, color) {
    setResultado({ instNome, score, tier, label, color }); setStage("resultado");
  }
  return (
    <div style={{ background: C.paper, minHeight: 600 }}>
      <Tag text="Smartphone do agente · em campo" />
      <div style={{ maxWidth: 430, margin: "0 auto", padding: "8px 20px 28px" }}>
        {stage === "lista" && <Lista onPick={(i) => { setAlvo(i); setStage("bateria"); }} />}
        {stage === "bateria" && <Bateria alvo={alvo} perfil={perfil}
          onAbrir={(k) => setStage(k === "gds15" ? "gds" : "minicog")} onVoltar={() => setStage("lista")} />}
        {stage === "gds" && <GDSFlow alvo={alvo} onConcluir={(s) => { const r = gdsRisk(s); concluir("GDS-15", s, r.tier, r.label, r.color); }} />}
        {stage === "minicog" && <MiniCogFlow alvo={alvo} onConcluir={(s) => {
          const tier = s >= 3 ? "baixo" : s >= 1 ? "moderado" : "alto";
          const label = s >= 3 ? "Sem sinais de declínio" : "Possível declínio cognitivo — investigar";
          const color = s >= 3 ? C.seiva : s >= 1 ? C.alertMid : C.alertHi;
          concluir("Mini-Cog", s, tier, label, color);
        }} />}
        {stage === "resultado" && <Resultado alvo={alvo} r={resultado}
          onEnviar={(rec) => { onRegistrar(alvo, resultado.instNome, resultado.score, resultado.tier, rec); setStage("enviado"); }} />}
        {stage === "enviado" && <Enviado onVoltar={() => { setStage("lista"); setResultado(null); }} />}
      </div>
    </div>
  );
}

function Tag({ text }) {
  return <div style={{ textAlign: "center", padding: "8px 0 0" }}>
    <span style={{ fontSize: 11, color: C.mute, letterSpacing: 1.5, textTransform: "uppercase" }}>{text}</span></div>;
}

function Lista({ onPick }) {
  return (
    <div>
      <Title eyebrow="Hoje · 2 visitas" title="Quem você vai visitar" />
      <p style={{ color: C.mute, fontSize: 14, marginTop: -4 }}>Selecione o idoso para iniciar a avaliação.</p>
      {FILA.map((p) => (
        <button key={p.id} onClick={() => onPick(p)} style={cardBtn}>
          <div><div style={{ fontWeight: 700, fontSize: 17 }}>{p.nome}, {p.idade}</div>
            <div style={{ color: C.mute, fontSize: 13, marginTop: 2 }}>{p.micro} · {p.obs}</div></div>
          <span style={pill(C.seiva)}>Abrir →</span>
        </button>
      ))}
      <div style={infoBox}><b>Bateria de triagem padronizada.</b> O ellos aplica instrumentos validados — a padronização garante que a avaliação não dependa da percepção pessoal de cada profissional.</div>
      <div style={{ marginTop: 10, padding: "10px 14px", fontSize: 12, color: C.mute, textAlign: "center" }}>
        Piloto DF · 1.031 agentes comunitários · 172 UBS · complementa o IVCF-20 na dimensão de saúde mental
      </div>
    </div>
  );
}

function Bateria({ alvo, perfil, onAbrir, onVoltar }) {
  const pode = PERFIS[perfil].pode;
  return (
    <div>
      <button onClick={onVoltar} style={backBtn}>← visitas</button>
      <Title eyebrow={`${alvo.nome} · ${PERFIS[perfil].nome}`} title="Instrumentos de triagem" />
      <p style={{ color: C.mute, fontSize: 13, marginTop: -4 }}>O ellos mostra o que o seu perfil pode aplicar. Itens com cadeado exigem treinamento específico.</p>
      {Object.entries(INSTRUMENTOS).map(([key, it]) => {
        const liberado = pode.includes(key); const jogavel = it.exec && liberado;
        return (
          <div key={key} style={{ background: C.white, border: `1px solid ${liberado ? C.line : "#E9E4D8"}`, borderRadius: 14, padding: 14, marginBottom: 10, opacity: liberado ? 1 : .6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: 99, background: it.cor }} />
                <span style={{ fontWeight: 700, fontSize: 16 }}>{it.nome}</span>
                {it.requerTreino && <span style={{ fontSize: 11, color: C.lock }}>🔒 requer certificação</span>}
              </div>
              <div style={{ color: C.mute, fontSize: 12.5, marginTop: 3 }}>{it.dim} · {it.tempo}</div>
              <div style={{ color: C.lock, fontSize: 11, marginTop: 2 }}>Aplica: {it.quem}</div>
            </div>
            {jogavel ? <button onClick={() => onAbrir(key)} style={pill(it.cor)}>Aplicar</button>
              : liberado ? <span style={{ ...pill(C.mute), opacity: .5, cursor: "default" }}>Em breve</span>
              : <span style={{ fontSize: 12, color: C.lock }}>Bloqueado</span>}
          </div>
        );
      })}
    </div>
  );
}

function GDSFlow({ alvo, onConcluir }) {
  const [i, setI] = useState(0); const [resp, setResp] = useState([]);
  function responder(sim) {
    const r = [...resp, sim]; setResp(r);
    if (i < GDS15.length - 1) setI(i + 1);
    else onConcluir(r.reduce((a, s, k) => a + (s === GDS15[k].scoredYes ? 1 : 0), 0));
  }
  return (
    <div>
      <Title eyebrow={`GDS-15 · ${alvo.nome}`} title={`Pergunta ${i + 1} de ${GDS15.length}`} />
      <Progress pct={Math.round((i / GDS15.length) * 100)} color={C.unit} />
      <div style={qCard}><p style={qText}>{GDS15[i].q}</p></div>
      <p style={hint}>Leia em voz alta e marque a resposta da pessoa.</p>
      <div style={{ display: "flex", gap: 12 }}>
        <Choice label="Sim" onClick={() => responder(true)} />
        <Choice label="Não" onClick={() => responder(false)} ghost />
      </div>
    </div>
  );
}

function MiniCogFlow({ alvo, onConcluir }) {
  const [step, setStep] = useState("intro"); const [marcadas, setMarcadas] = useState([]);
  return (
    <div>
      <Title eyebrow={`Mini-Cog · ${alvo.nome}`} title="Triagem cognitiva rápida" />
      {step === "intro" && (<>
        <div style={qCard}><p style={{ ...qText, fontSize: 18 }}>Peça à pessoa para repetir e memorizar 3 palavras:</p>
          <p style={{ fontFamily: FD, fontSize: 24, color: C.seiva, fontWeight: 800, margin: "6px 0 0" }}>{MINICOG_PALAVRAS.join(" · ")}</p></div>
        <Choice label="A pessoa repetiu — continuar" onClick={() => setStep("recall")} full /></>)}
      {step === "recall" && (<>
        <p style={hint}>Após desenhar o relógio, quais palavras a pessoa lembrou?</p>
        {MINICOG_PALAVRAS.map((w) => { const on = marcadas.includes(w);
          return <button key={w} onClick={() => setMarcadas(on ? marcadas.filter(x => x !== w) : [...marcadas, w])}
            style={{ width: "100%", padding: 16, marginBottom: 10, borderRadius: 14, cursor: "pointer", fontSize: 17, fontWeight: 700, textAlign: "left", background: on ? "rgba(31,138,91,.12)" : C.white, border: `2px solid ${on ? C.seiva : C.line}`, color: C.ink }}>{on ? "✓ " : "○ "}{w}</button>;
        })}
        <Choice label="Continuar para o relógio" onClick={() => setStep("clock")} full /></>)}
      {step === "clock" && (<>
        <div style={qCard}><p style={qText}>A pessoa desenhou o relógio corretamente (números e ponteiros na hora certa)?</p></div>
        <div style={{ display: "flex", gap: 12 }}>
          <Choice label="Sim" onClick={() => onConcluir(marcadas.length + 2)} />
          <Choice label="Não" onClick={() => onConcluir(marcadas.length + 0)} ghost />
        </div></>)}
    </div>
  );
}

/* ---- Resultado + recomendação clínica por IA (demo) ---- */
function Resultado({ alvo, r, onEnviar }) {
  const semRisco = r.tier === "baixo";
  const [rec, setRec] = useState(null);
  const [loading, setLoading] = useState(false);

  function gerarRecomendacao() {
    setLoading(true);
    // Demo: simula a latência de uma chamada de IA e devolve um texto coerente.
    // Em produção, isto chamaria a API da Claude através de um backend seguro.
    setTimeout(() => {
      setRec(recomendacaoSimulada(r, alvo));
      setLoading(false);
    }, 1600);
  }

  return (
    <div>
      <Title eyebrow={`${r.instNome} · concluído`} title={alvo.nome} />
      <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 18, padding: 22, textAlign: "center" }}>
        <div style={{ fontSize: 12, color: C.mute, letterSpacing: 1, textTransform: "uppercase" }}>Resultado · {r.instNome}</div>
        <div style={{ fontSize: 54, fontWeight: 800, fontFamily: FD, color: r.color, lineHeight: 1.1 }}>{r.score}</div>
        <div style={{ display: "inline-block", marginTop: 6, padding: "6px 14px", borderRadius: 99, background: r.color, color: C.white, fontWeight: 700, fontSize: 14 }}>Risco {r.tier}</div>
        <p style={{ fontSize: 15, marginTop: 14, marginBottom: 0 }}>{r.label}</p>
      </div>

      {!semRisco && (
        <div style={{ marginTop: 16 }}>
          {!rec && !loading && (
            <button onClick={gerarRecomendacao} style={{ width: "100%", padding: 14, borderRadius: 14, border: `2px solid ${C.ouroDk}`, background: "rgba(169,152,83,.12)", color: C.ouroDk, fontSize: 15, fontWeight: 800, cursor: "pointer" }}>
              ✨ Gerar recomendação de conduta (IA)
            </button>
          )}
          {loading && <div style={{ padding: 16, textAlign: "center", color: C.mute, fontSize: 14 }}>Analisando o caso…</div>}
          {rec && (
            <div style={{ padding: 16, borderRadius: 14, background: "rgba(169,152,83,.10)", border: `1px solid ${C.ouro}`, fontSize: 14, lineHeight: 1.5 }}>
              <div style={{ fontSize: 11, color: C.ouroDk, fontWeight: 800, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>✨ Recomendação de conduta · apoio à decisão</div>
              {rec}
              <div style={{ fontSize: 11, color: C.mute, marginTop: 10, fontStyle: "italic" }}>Sugestão de apoio à decisão. Não substitui avaliação profissional.</div>
            </div>
          )}
        </div>
      )}

      <button onClick={() => onEnviar(rec)} style={{ width: "100%", marginTop: 16, padding: 18, borderRadius: 16, border: semRisco ? `2px solid ${C.unit}` : "none", background: semRisco ? C.white : C.ouroDk, color: semRisco ? C.unit : C.white, fontSize: 17, fontWeight: 800, cursor: "pointer" }}>
        {semRisco ? "Registrar acompanhamento" : "Gerar encaminhamento →"}
      </button>
    </div>
  );
}

function Enviado({ onVoltar }) {
  return (
    <div style={{ textAlign: "center", paddingTop: 40 }}>
      <div style={{ width: 70, height: 70, borderRadius: 99, background: C.seiva, color: C.white, display: "grid", placeItems: "center", fontSize: 36, margin: "0 auto 16px" }}>✓</div>
      <h3 style={{ fontFamily: FD, fontSize: 23, margin: "0 0 8px" }}>Encaminhamento enviado</h3>
      <p style={{ color: C.mute, fontSize: 15, maxWidth: 290, margin: "0 auto 22px" }}>A equipe da UBS já recebeu. Siga para a próxima visita.</p>
      <button onClick={onVoltar} style={{ padding: "13px 22px", borderRadius: 12, border: `2px solid ${C.unit}`, background: "transparent", color: C.unit, fontWeight: 700, cursor: "pointer" }}>Voltar às visitas</button>
      <p style={{ fontSize: 12, color: C.mute, marginTop: 18 }}>Veja chegar no <b>Painel da UBS</b> →</p>
    </div>
  );
}

/* ============================================================ UBS ============ */
function UBSPanel({ dados, flash }) {
  const [sel, setSel] = useState(null);
  const rank = { alto: 0, moderado: 1, baixo: 2 };
  const ordenado = useMemo(() => [...dados].sort((a, b) => rank[a.tier] - rank[b.tier]), [dados]);
  const alerta = dados.filter((d) => d.tier !== "baixo").length;
  const cor = (t) => t === "alto" ? C.alertHi : t === "moderado" ? C.alertMid : C.seiva;
  return (
    <div style={{ background: C.unit, minHeight: 600, color: C.white }}>
      <Tag text="Computador da unidade · equipe de saúde" />
      <div style={{ padding: "8px 22px 28px" }}>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,.55)", letterSpacing: 1.5, textTransform: "uppercase" }}>UBS 5 · Ceilândia — SES/DF</div>
        <h2 style={{ fontFamily: FD, fontSize: 25, margin: "2px 0 14px" }}>Triagens recebidas</h2>
        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          <Kpi n={dados.length} label="Triagens" /><Kpi n={alerta} label="Em alerta" accent={C.ouro} />
        </div>
        {sel ? <Detalhe item={sel} cor={cor} onVoltar={() => setSel(null)} /> :
          ordenado.map((d) => { const isF = flash === d.id;
            return <button key={d.id} onClick={() => setSel(d)} style={{ width: "100%", textAlign: "left", cursor: "pointer", background: isF ? "rgba(31,138,91,.28)" : "rgba(255,255,255,.06)", border: `1px solid ${isF ? C.seiva : "rgba(255,255,255,.12)"}`, borderRadius: 14, padding: 14, marginBottom: 10, transition: "background .4s", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 16 }}>{d.nome}, {d.idade}</span>
                {d.novo && <span style={{ background: C.seiva, fontSize: 10, fontWeight: 800, padding: "2px 7px", borderRadius: 6 }}>NOVO</span>}</div>
                <div style={{ color: "rgba(255,255,255,.55)", fontSize: 12, marginTop: 2 }}>{d.inst} · {d.micro} · {d.ts}</div></div>
              <div style={{ textAlign: "right" }}><div style={{ width: 12, height: 12, borderRadius: 99, background: cor(d.tier), marginLeft: "auto", marginBottom: 4 }} />
                <span style={{ fontSize: 12, color: "rgba(255,255,255,.7)" }}>{d.score}</span></div>
            </button>;
          })}
      </div>
    </div>
  );
}

function Kpi({ n, label, accent }) {
  return <div style={{ flex: 1, background: "rgba(255,255,255,.06)", borderRadius: 12, padding: "12px 14px" }}>
    <div style={{ fontFamily: FD, fontSize: 28, fontWeight: 800, color: accent || C.white }}>{n}</div>
    <div style={{ fontSize: 12, color: "rgba(255,255,255,.6)" }}>{label}</div></div>;
}

function Detalhe({ item, cor, onVoltar }) {
  return (
    <div style={{ background: "rgba(255,255,255,.06)", borderRadius: 16, padding: 18 }}>
      <button onClick={onVoltar} style={{ background: "none", border: "none", color: "rgba(255,255,255,.7)", cursor: "pointer", fontSize: 13, padding: 0, marginBottom: 12 }}>← lista</button>
      <h3 style={{ fontFamily: FD, fontSize: 23, margin: "0 0 2px" }}>{item.nome}, {item.idade}</h3>
      <div style={{ color: "rgba(255,255,255,.55)", fontSize: 13, marginBottom: 16 }}>{item.micro} · {item.inst} · {item.ts.toLowerCase()}</div>
      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <div style={{ flex: 1, background: cor(item.tier), borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 12, opacity: .9 }}>{item.inst}</div>
          <div style={{ fontFamily: FD, fontSize: 30, fontWeight: 800 }}>{item.score}</div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Risco {item.tier}</div>
        </div>
        <div style={{ flex: 1.3, background: "rgba(255,255,255,.06)", borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,.55)", marginBottom: 4 }}>Observação do agente</div>
          <div style={{ fontSize: 14 }}>{item.obs}</div>
        </div>
      </div>
      {item.recomendacao && (
        <div style={{ background: "rgba(169,152,83,.15)", border: `1px solid ${C.ouro}`, borderRadius: 12, padding: 14, marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: C.ouro, fontWeight: 800, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>✨ Recomendação de conduta (IA)</div>
          <div style={{ fontSize: 13.5, lineHeight: 1.5, color: "rgba(255,255,255,.92)" }}>{item.recomendacao}</div>
        </div>
      )}
      <div style={{ fontSize: 12, color: "rgba(255,255,255,.55)", marginBottom: 6 }}>Encaminhamento (FHIR · ServiceRequest)</div>
      <div style={{ background: "rgba(0,0,0,.25)", borderRadius: 10, padding: 12, fontFamily: "monospace", fontSize: 11.5, color: "#9fe0c4", lineHeight: 1.6, marginBottom: 16 }}>
        {`{ "resourceType":"ServiceRequest", "priority":"${item.tier === "alto" ? "urgent" : "routine"}",`}<br />
        {`  "reason":"${item.inst} = ${item.score}", "code":"Avaliação saúde mental" }`}
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <button style={{ flex: 1, padding: 14, borderRadius: 12, border: "none", background: C.seiva, color: C.white, fontWeight: 800, fontSize: 15, cursor: "pointer" }}>Agendar avaliação</button>
        <button style={{ padding: 14, borderRadius: 12, border: "1px solid rgba(255,255,255,.25)", background: "transparent", color: C.white, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Acionar CAPS</button>
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */
function Title({ eyebrow, title }) {
  return <div style={{ margin: "14px 0 14px" }}>
    <div style={{ fontSize: 11, color: C.ouroDk, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700 }}>{eyebrow}</div>
    <h2 style={{ fontFamily: FD, fontSize: 25, margin: "2px 0 0", color: C.unit }}>{title}</h2></div>;
}
function Progress({ pct, color }) {
  return <div style={{ height: 8, background: C.line, borderRadius: 99, margin: "4px 0 22px", overflow: "hidden" }}>
    <div style={{ width: `${pct}%`, height: "100%", background: color, transition: "width .3s" }} /></div>;
}
function Choice({ label, onClick, ghost, full }) {
  return <button onClick={onClick} style={{ flex: full ? "none" : 1, width: full ? "100%" : "auto", padding: "18px 0", borderRadius: 16, cursor: "pointer", fontSize: 18, fontWeight: 800, marginTop: full ? 8 : 0, background: ghost ? C.white : C.unit, color: ghost ? C.unit : C.white, border: `2px solid ${C.unit}` }}>{label}</button>;
}
const cardBtn = { width: "100%", textAlign: "left", background: C.white, border: `1px solid ${C.line}`, borderRadius: 16, padding: 16, marginBottom: 12, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" };
const pill = (bg) => ({ background: bg, color: "#fff", fontSize: 13, fontWeight: 700, padding: "8px 14px", borderRadius: 10, whiteSpace: "nowrap", border: "none", cursor: "pointer" });
const infoBox = { marginTop: 16, padding: 14, background: "rgba(31,138,91,.08)", borderRadius: 12, fontSize: 13, color: C.unitSoft };
const backBtn = { background: "none", border: "none", color: C.mute, cursor: "pointer", fontSize: 13, padding: "8px 0 0" };
const qCard = { background: C.white, border: `1px solid ${C.line}`, borderRadius: 18, padding: "28px 22px", minHeight: 140, display: "grid", placeItems: "center", textAlign: "center" };
const qText = { fontSize: 21, fontWeight: 600, lineHeight: 1.4, margin: 0, color: C.ink };
const hint = { textAlign: "center", color: C.mute, fontSize: 13, margin: "14px 0" };

function Fonts() {
  return <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;600;700&display=swap');
    * { box-sizing: border-box; }
    button:focus-visible { outline: 3px solid ${C.ouroDk}; outline-offset: 2px; }
    @media (prefers-reduced-motion: reduce){ * { transition: none !important; } }
  `}</style>;
}
