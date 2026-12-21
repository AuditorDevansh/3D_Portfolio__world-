"use client";

import dynamic from "next/dynamic";
import { useState, useCallback, type KeyboardEvent } from "react";

const GuidedWorld = dynamic(() => import("./components/GuidedWorld"), { ssr: false });

const stops = [
  {
    label: "Overview", index: "00", title: "Build with care.\nShow the work.",
    body: "I’m Devansh Mishra. I build Salesforce workflows and web apps, with a focus on what happens when the original plan breaks.",
    cue: "Start with a Salesforce workflow that can recommend without moving appointments.",
    color: "#8bdcff",
  },
  {
    label: "Salesforce Lab", index: "01", title: "A write needs a green light.",
    body: "My healthcare scheduling assistant separates approval-gated absence registration from read-only planning. One tool to record, another to investigate.",
    cue: "Next, follow a report through a network outage.",
    color: "#92e4ff", anchor: "salesforce",
  },
  {
    label: "Ground Truth", index: "02", title: "Build for the moments signal drops.",
    body: "Ground Truth saves civic issue reports locally first. When connectivity returns, the outbox can retry without treating the same report as new.",
    cue: "Next, see the people and practice behind the projects.",
    color: "#abf4ce", anchor: "ground-truth",
  },
  {
    label: "Trailhead", index: "03", title: "Learn it. Build it. Share it.",
    body: "Trailhead Ranger, AIforce League hands-on builds, and completed Astrea training in Data Cloud, Marketing Cloud Next, and Tableau.",
    cue: "The tour ends here. Explore the project evidence below or start again.",
    color: "#ffd7a3",
  },
] as const;

const profile = "https://github.com/AuditorDevansh";
const trailhead = "https://www.salesforce.com/trailblazer/devanshm29";
const linkedin = "https://www.linkedin.com/in/devansh-mishra-013426253/";
const proof = profile + "/AuditorDevansh/blob/main/CASE-STUDIES.md";
const ground = profile + "/Offline-first-local-issue-reporter---Ground-Truth-";

export default function Page() {
  const [stop, setStop] = useState(0);
  const [sceneStatus, setSceneStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const [staticView, setStaticView] = useState(false);
  const [sceneSeen, setSceneSeen] = useState(false);
  const handleSceneStatus = useCallback((status: typeof sceneStatus) => {
    setSceneStatus(status);
    if (status === "ready") setSceneSeen(true);
  }, []);
  const current = stops[stop];
  const advance = () => setStop((n) => n === stops.length - 1 ? 0 : n + 1);
  const retreat = () => setStop((n) => Math.max(0, n - 1));
  function handleArrows(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      if (event.key === "ArrowLeft") retreat();
      else setStop((n) => Math.min(stops.length - 1, n + 1));
    }
  }
  return (
    <main id="top" className="portfolio">
      <a className="skip" href="#case-studies">Skip the tour and read the case studies</a>
      <header className="site-header wrap">
        <a className="identity" href="#top"><span className="brand-mark" aria-hidden="true">DM</span><span>Devansh Mishra<small>Salesforce &middot; Web &middot; Automation</small></span></a>
        <nav aria-label="Main navigation">
          <a href="#case-studies">Case studies</a>
          <a href={profile}>GitHub <span aria-hidden="true">↗︎</span></a>
        </nav>
      </header>
      <section className="hero wrap" aria-label="Guided portfolio" data-station={current.index}>
        <div className="hero-copy">
          <p className="eyebrow"><span></span> THE FIELD LINE <span className="eyebrow-divider"></span> DEVANSH MISHRA</p>
          <p aria-live="polite" aria-atomic="true" className="sr-only">{current.label}. {current.title} {current.cue}</p>
          <div className="stop-intro">
            {stops.map((station, i) => (
              <div key={station.label} className={i === stop ? "current-stop" : "inactive-stop"} aria-hidden={i !== stop ? true : undefined}>
                <p className="chapter">{station.index} / {station.label}</p>
                {i === 0
                  ? <h1>Build with care.<br/><em>Show the work.</em></h1>
                  : <><h1 className="sr-only">Devansh Mishra’s guided portfolio</h1><h2 className="stop-title">{station.title}</h2></>}
                <p className="hero-lead">{station.body}</p>
              </div>
            ))}
          </div>
          <div className="hero-links">
            <button className="primary" type="button" onClick={advance}>{stop === 0 ? "Start the tour" : stop === 3 ? "Restart tour" : "Next stop"} <span aria-hidden="true">↗︎</span></button>
            {"anchor" in current ? <a href={"#" + current.anchor}>Read the field notes <span aria-hidden="true">↓</span></a> : stop === 3 ? <a href={trailhead}>View Trailblazer profile <span aria-hidden="true">↗︎</span></a> : <a href="#case-studies">Skip to case studies <span aria-hidden="true">↓</span></a>}
          </div>
          <div className="guide"><span className="guide-icon" aria-hidden="true">✧</span><div><b>FROM YOUR GUIDE</b><div className="guide-cues">{stops.map((station, i) => <p key={station.label} className={i === stop ? undefined : "inactive-stop"} aria-hidden={i !== stop ? true : undefined}>{station.cue}</p>)}</div></div></div>
        </div>
        <div className="experience">
          <div className="stage" aria-label="Illustrated portfolio route">
            <div className="stage-top"><span><i></i> THE FIELD LINE / ROUTE 01</span><span>{current.index} &middot; {current.label}</span></div>
            <div className="stage-bg" aria-hidden="true"></div>
            <div className="scene-fallback" aria-hidden="true" hidden={!staticView && sceneStatus === "ready"}>
              <svg viewBox="0 0 620 480" fill="none" role="presentation" focusable="false">
                <defs><linearGradient id="land" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#bb7053"/><stop offset="1" stopColor="#844a4d"/></linearGradient></defs>
                <path d="M96 253L281 139L535 249L345 372Z" fill="url(#land)" stroke="#814c48"/>
                <path d="M96 253L345 372V392L96 274ZM345 372L535 249V269L345 392Z" fill="#613340" stroke="#8b4c4a"/>
                <path d="M169 272L209 258L298 244L374 221L442 268L478 262" stroke="#fff0d9" strokeWidth="3" strokeDasharray="4 8"/>
                <g transform={["translate(169 272)", "translate(209 258)", "translate(374 221)", "translate(442 268)"][stop]}><rect x="-11" y="-6" width="22" height="11" rx="3" fill="#dff5ff"/><path d="M-6 -2H6" stroke="#193f62" strokeWidth="2" strokeLinecap="round"/></g>
                <circle cx="209" cy="258" r={stop === 1 ? "5" : "3"} fill="#38927d"/>
                <circle cx="374" cy="221" r={stop === 2 ? "5" : "3"} fill="#b7a8db"/>
                <circle cx="442" cy="268" r={stop === 3 ? "5" : "3"} fill="#ffd491"/>
                <path d="M200 232V171H227V232M196 171L213 147L232 171" fill="#2f876f" stroke="#a7d8aa"/>
                <path d="M373 207V163H402V207M367 163L387 142L410 163" fill="#6f628d" stroke="#e1d5f6"/>
                <path d="M433 256V174H448V256M428 174L440 153L453 174" fill="#bf703f" stroke="#ffdba4"/>
              </svg>
            </div>
            {!staticView && <GuidedWorld stop={stop} onStatus={handleSceneStatus} />}
            <div className="stage-bottom">
              <span>{staticView || sceneStatus === "fallback" ? "ILLUSTRATED MAP" : sceneStatus === "ready" ? "GUIDED 3D WORLD" : "LOADING 3D WORLD"}</span>
              {sceneSeen ? <button className="motion-toggle" type="button" aria-disabled={sceneStatus === "loading" ? true : undefined} onClick={() => { if (sceneStatus === "loading") return; if (staticView) setSceneStatus("loading"); setStaticView(!staticView); }}>{staticView ? "Enable 3D" : sceneStatus === "loading" ? "Loading 3D" : "Static view"}</button> : null}
            </div>
          </div>
          <nav className="tour-nav" aria-label="Tour steps" onKeyDown={handleArrows}>
            <button className="step-arrow" type="button" onClick={retreat} aria-disabled={stop === 0 ? true : undefined} aria-label="Previous stop">←</button>
            <ol>
              {stops.map((station, i) => <li key={station.label}><button type="button" aria-current={i === stop ? "step" : undefined} onClick={() => setStop(i)}><small>{station.index}</small><span>{station.label}</span></button></li>)}
            </ol>
            <button className="step-arrow" type="button" onClick={() => setStop((n) => Math.min(stops.length - 1, n + 1))} aria-disabled={stop === stops.length - 1 ? true : undefined} aria-label="Next stop">→</button>
          </nav>
        </div>
      </section>
      <section id="case-studies" className="case-section wrap" tabIndex={-1}>
        <p className="eyebrow"><span></span> THE FIELD NOTES / 01–02</p>
        <h2>Two builds, two failure modes.</h2>
        <p className="section-lead">What I expected to go wrong, what I built, and what the evidence actually showed.</p>
        <div className="case-grid">
          <article className="case case-blue" id="salesforce">
            <p className="chapter">01 / SALESFORCE · SYNTHETIC DEMO</p>
            <h3>Healthcare scheduling assistant</h3>
            <dl><div><dt>Problem</dt><dd>Record an absence without moving appointments on someone’s behalf.</dd></div><div><dt>Decision</dt><dd>A Flow registers the approved absence; a separate Apex/MCP path only reads and plans.</dd></div><div><dt>Test result</dt><dd>Five affected appointments, zero confirmed alternative slots, and no appointments moved.</dd></div></dl>
            <a href={proof + "#healthcare-scheduling-assistant"}>Read the case study <span aria-hidden="true">↗︎</span></a>
          </article>
          <article className="case case-green" id="ground-truth">
            <p className="chapter">02 / OFFLINE-FIRST · BHARAT BUILDS</p>
            <h3>Ground Truth</h3>
            <dl><div><dt>Problem</dt><dd>Field reports shouldn’t disappear when connectivity drops.</dd></div><div><dt>Decision</dt><dd>Save locally to IndexedDB, queue the report, then reuse the same ID when retrying.</dd></div><div><dt>Evidence</dt><dd>The public repo includes the client, backend and handler tests. Production adoption isn’t claimed.</dd></div></dl>
            <a href={ground}>Explore the source <span aria-hidden="true">↗︎</span></a>
          </article>
        </div>
      </section>
      <footer className="site-footer wrap"><div><b>Devansh Mishra</b><p>Open to entry-level Salesforce and platform roles.</p></div><div><a href={linkedin}>LinkedIn ↗︎</a><a href={profile}>GitHub ↗︎</a><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
