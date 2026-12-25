"use client";
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import Scene from "./Scene";
import { greeting } from "./greeting";

function Snowflake() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="-16 -16 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      aria-hidden
    >
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d="M0 0V-15M-4 -11L0 -7L4 -11M-2 -14L0 -12L2 -14"
        />
      ))}
    </svg>
  );
}



function Agreement({ result, paused }) {
  const [denied, setDenied] = useState(false);
  const paper = useRef(null);
  const [downloading, setDownloading] = useState(false);
  const [failed, setFailed] = useState(false);
  async function download() {
    setDownloading(true);
    setFailed(false);
    try {
      const { saveAgreement } = await import("./saveAgreement");
      await saveAgreement(paper.current);
    } catch (error) {
      console.error(error);
      setFailed(true);
    } finally {
      setDownloading(false);
    }
  }
  return (
    <article className="agreement">
      <div ref={paper} className={"paper" + (paused ? " still" : "")}>
        <div className="registry">Cartório das Amizades · Nº 2027</div>
        <h2>Contrato de renovação<br />de amizade</h2>
        <div className="term">1º de janeiro a 31 de dezembro de 2027</div>
        <p>Eu, <b>{result.name}</b>, pelo simples ato de escrever meu nome na página anterior, renovo minha amizade com <b>Luan</b> nos seguintes termos.</p>
        <p><b>Art. 1º</b> As partes se comprometem a transformar pelo menos um “vamos marcar” em um rolê de verdade.</p>
        <p><b>Art. 2º</b> Fica proibido esquecer o aniversário do Luan, dia <b>28 de dezembro</b>. Este documento já vale como lembrete.</p>
        <p><b>Art. 3º</b> A renovação é automática e irrevogável. Alegar que “achei que era só um cartão de Natal” não anula a assinatura.</p>
        {result.gustavo && (
          <>
            <p><b>Art. 4º</b> Luan se compromete a não esquecer o aniversário do Gustavo, dia <b>23 de maio</b>. Afinal, se o meu tá no art. 2º, o dele também tinha que entrar.</p>
            <p><b>Art. 5º</b> Se um de nós trocar o outro por uma mulher, quem der o bolo paga a prenda que os dois combinarem. Vale pros dois, sem choro.</p>
          </>
        )}
        <div className="signatures">
          <div><span>Luan</span>Contratante</div>
          <div><span className="autograph">{result.name}</span>Contratado(a)</div>
        </div>
        <div className="stamp">✦ Irrevogável ✦</div>
      </div>
      <p className="thanks">{result.name}, {result.message[0].toLowerCase() + result.message.slice(1)}</p>
      <button className="open download" disabled={downloading} onClick={download}>
        {downloading ? "Preparando PDF…" : "Baixar contrato em PDF ↓"}
      </button>
      {failed && <small role="alert">Não consegui gerar o PDF. Tente de novo.</small>}
      <div role="status">
        {denied ? <small>Pedido negado. O jurídico mandou você reler o art. 3º. 🤝</small> :
          <button className="reset" onClick={() => setDenied(true)}>Tentar revogar o contrato</button>}
      </div>
    </article>
  );
}

function Ending({ paused }) {
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (location.hash === "#nome" && performance.getEntriesByType("navigation")[0]?.type === "reload") {
      const input = ref.current.querySelector("input");
      input.value = "";
      input.focus({preventScroll:true});
      input.scrollIntoView({block:"center", behavior:"instant"});
    }
  }, []);
  useEffect(() => {
    if (!result?.name) return;
    ref.current.focus({ preventScroll: true });
    ref.current.scrollIntoView({ block: result.special ? "center" : "start" });
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timers = [0.22, 0.79, 0.46, 0.14, 0.86].map((x, i) =>
      setTimeout(
        () => {
          confetti({
            particleCount: 85,
            spread: 360,
            startVelocity: 34,
            gravity: 0.68,
            ticks: 130,
            scalar: 0.78,
            origin: { x, y: i === 2 ? 0.19 : 0.32 },
            colors: ["#ffdc87", "#ff756d", "#86f8cd", "#fff6db"],
            shapes: ["circle", "star"],
          });
        },
        (result.special ? 450 : 2550) + i * 390,
      ),
    );
    return () => {
      timers.forEach(clearTimeout);
      confetti.reset();
    };
  }, [result, paused]);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const next = await greeting(new FormData(e.currentTarget));
      setResult(next);
      if (next.name) history.replaceState(null, "", "#nome");
    } catch {
      setResult({ error: "O recado não chegou. Tenta de novo?" });
    } finally {
      setBusy(false);
    }
  }
  return (
    <section id="nome" ref={ref} tabIndex={-1}>
      {!result?.name ? (
        <form onSubmit={submit}>
          <Snowflake />
          <h2>
            <label htmlFor="name">Qual é o seu nome?</label>
          </h2>
          <input
            id="name"
            name="name"
            autoComplete="off"
            placeholder="Seu nome"
            maxLength={60}
            required
          />
          {result?.error && <p role="alert">{result.error}</p>}
          <button className="open" disabled={busy}>
            {busy ? "Abrindo…" : "Abrir meu recado"} <span>→</span>
          </button>
        </form>
      ) : !result.special ? (
        <Agreement result={result} paused={paused} />
      ) : (
        <article>
          <div className="ornament">✦</div>
          <h2>{result.name},</h2>
          <p>{result.message}</p>
          {result.extra && <p>{result.extra}</p>}
          {result.family ? (
            <div className="signature">Com amor, seu filho Luan</div>
          ) : <>
          <div className="contract">
            Contrato de amizade renovado para <strong>2027</strong>
          </div>
          <small>Ah, e lembra que dia 28 é meu aniversário, hein? 👀</small>
          </>}
          <button className="reset" onClick={() => setResult(null)}>
            Trocar o nome
          </button>
        </article>
      )}
    </section>
  );
}

export default function Page() {
  const [paused, setPaused] = useState(false);
  return (
    <main>
      <Scene background paused={paused} />
      <header>
        <div>
          <Snowflake />
          Natal 2026
        </div>
        <button
          title={paused ? "Retomar animação" : "Pausar animação"}
          onClick={() => setPaused(!paused)}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="currentColor"
            aria-hidden
          >
            <path
              d={paused ? "M3 1L13 7L3 13Z" : "M3 1H5.5V13H3ZM8.5 1H11V13H8.5Z"}
            />
          </svg>
          {paused ? "Retomar" : "Pausar"}
        </button>
      </header>
      <section className="hero">
        <Scene paused={paused} />
        <h1>Feliz Natal!</h1>
        <div className="ornament" aria-hidden>
          ✦
        </div>
        <a href="#recado">
          Role para ler
          <svg
            width="18"
            height="24"
            viewBox="0 0 18 24"
            stroke="currentColor"
            fill="none"
            aria-hidden
          >
            <path d="M9 1V22M2 15L9 22L16 15" />
          </svg>
        </a>
      </section>
      <section id="recado">
        <article>
          <Snowflake />
          <h2>Que ano legal, viu?</h2>
          <p>
            Quando penso em 2026, lembro das risadas, das conversas que
            começaram do nada e dos dias que ficaram mais leves só porque você
            estava por perto.
          </p>
          <p>
            Muito obrigado pela sua amizade e pela sua companhia. Que Deus
            abençoe você e sua família neste Natal e no ano que vem!
          </p>
          <div className="signature">Com carinho, Luan</div>
          <a href="#nome">Tem mais uma coisinha ↓</a>
        </article>
      </section>
      <Ending paused={paused} />
      <footer style={{ position: "relative", textAlign: "center", padding: "0 0 24px", fontSize: 12, color: "var(--gold)" }}>Versão 1.1</footer>
    </main>
  );
}
