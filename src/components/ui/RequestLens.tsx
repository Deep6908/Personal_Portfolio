"use client";

import { Play, RotateCcw, Square } from "lucide-react";
import { type CSSProperties, useCallback, useEffect, useId, useRef, useState } from "react";
import { scenarios } from "./request-scenarios";
import "./request-lens.css";

const stageDuration = 850;
const nodes = [
  { x: 12.5, y: 34 },
  { x: 37, y: 61 },
  { x: 63, y: 34 },
  { x: 87.5, y: 61 },
];
const routes = [
  "M0 75 H75",
  "M75 75 H128 L187 134 H222",
  "M222 134 H268 L327 75 H378",
  "M378 75 H424 L483 134 H525",
  "M525 134 H600",
];

type Scenario = (typeof scenarios)[number];
type Playback = { step: number; status: "ready" | "running" | "paused" | "inspecting" | "passed" | "failed" };

const ready: Playback = { step: 0, status: "ready" };
const statusLabels: Record<Playback["status"], string> = {
  ready: "Ready",
  running: "Running",
  paused: "Stopped",
  inspecting: "Inspecting",
  passed: "Complete",
  failed: "Issue detected",
};

function PipelineDiagram({ scenario, playback, alternate, onInspect }: {
  scenario: Scenario;
  playback: Playback;
  alternate: boolean;
  onInspect: (index: number) => void;
}) {
  const { status, step } = playback;
  const running = status === "running";
  const showTrail = status !== "ready" && status !== "inspecting";
  const hasIssue = alternate && showTrail && step >= scenario.alternate.checkpoint;
  const reachedExit = status === "passed" || (status === "failed" && !scenario.alternate.stopsFlow);

  return (
    <div className="lens-map">
      <svg className="lens-circuit" viewBox="0 0 600 220" preserveAspectRatio="none" aria-hidden="true">
        <g className="lens-board-traces">
          <path d="M0 110 H59 L101 152 H146 L191 197 H294 M0 123 H51 L94 166 H139 L183 210 H340 L374 176 H402" />
          <path d="M0 52 H111 L141 22 H202 M0 42 H106 L136 12 H248 M143 75 L171 47 H239 L273 13 H414 M196 76 H243 L263 56 H300" />
          <path d="M600 86 H511 L459 34 H368 L327 75 M600 71 H521 L467 17 H449 M600 101 H511 L501 111 H482 M600 176 H535 L512 199 H438" />
          <path d="M125 111 H151 M290 107 H322 L348 133 H411 L451 173 H485 M318 109 L355 147 H405 L447 189 H484 M365 97 L397 129 H456" />
          <circle cx="202" cy="22" r="3"/><circle cx="248" cy="12" r="3"/><circle cx="414" cy="13" r="3"/><circle cx="196" cy="76" r="3"/>
          <circle cx="294" cy="197" r="3"/><circle cx="402" cy="176" r="3"/><circle cx="438" cy="199" r="3"/><circle cx="485" cy="173" r="3"/>
          <circle cx="125" cy="111" r="3"/><circle cx="449" cy="17" r="3"/>
        </g>
        <g className="lens-routes">
          {routes.map(path => <path key={path} d={path} />)}
        </g>
        {showTrail && routes.slice(0, step + (reachedExit ? 2 : 1)).map((path, index) => (
          <path key={path} className="lens-energized" data-arriving={running && index === step} d={path} pathLength="1" />
        ))}
        {running && (
          <g key={step} className="lens-packet">
            <circle className="lens-packet-halo" r="10" />
            <circle r="3" />
            <animateMotion
              path={routes[step]}
              dur={`${stageDuration}ms`}
              begin="indefinite"
              fill="freeze"
              ref={animation => { (animation as SVGAnimationElement | null)?.beginElement?.(); }}
            />
          </g>
        )}
      </svg>
      <div className="lens-checkpoints" role="group" aria-label="Inspect a checkpoint">
        {scenario.checkpoints.map(({ label, icon: Icon }, index) => (
          <button
            key={label}
            type="button"
            className="lens-checkpoint"
            style={{ left: `${nodes[index].x}%`, top: `${nodes[index].y}%` }}
            data-active={status !== "ready" && index === step}
            data-past={showTrail && (index < step || status === "passed")}
            data-issue={hasIssue && index === scenario.alternate.checkpoint}
            aria-pressed={status === "inspecting" && index === step}
            onClick={() => onInspect(index)}
          >
            <span className="lens-chip"><Icon size={18} strokeWidth={1.6} aria-hidden="true" /></span>
            <span className="lens-checkpoint-label">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function RequestLens() {
  const titleId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const introPlayed = useRef(false);
  const [selected, setSelected] = useState(0);
  const [alternate, setAlternate] = useState(false);
  const [playback, setPlayback] = useState<Playback>(ready);
  const [announcement, setAnnouncement] = useState("");
  const scenario = scenarios[selected];
  const { status, step } = playback;
  const running = status === "running";
  const canRun = status === "ready" || status === "inspecting";
  const RunIcon = running ? Square : canRun ? Play : RotateCcw;

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const interrupt = useCallback(() => {
    clearTimers();
    setPlayback(current => current.status === "running" ? { ...current, status: "paused" } : current);
  }, [clearTimers]);

  const run = useCallback((flow: Scenario, useAlternate: boolean) => {
    introPlayed.current = true;
    clearTimers();
    const failure = useAlternate ? flow.alternate : null;
    const lastStep = failure?.stopsFlow ? failure.checkpoint : flow.checkpoints.length - 1;
    const finish = () => {
      const outcome = failure ?? flow.success;
      setPlayback({ step: lastStep, status: failure ? "failed" : "passed" });
      setAnnouncement(`${outcome.event}. ${outcome.description}`);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    setPlayback({ step: 0, status: "running" });
    setAnnouncement(`${flow.label} flow started.`);
    for (let index = 1; index <= lastStep; index++) {
      timers.current.push(setTimeout(() => setPlayback({ step: index, status: "running" }), index * stageDuration));
    }
    timers.current.push(setTimeout(finish, (lastStep + 1) * stageDuration));
  }, [clearTimers]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => { if (motion.matches) interrupt(); };
    const onVisibilityChange = () => { if (document.hidden) interrupt(); };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < .35 || document.hidden) return;
      if (!introPlayed.current && !motion.matches) run(scenarios[0], false);
      observer.disconnect();
    }, { threshold: .35 });

    if (rootRef.current) observer.observe(rootRef.current);
    motion.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      clearTimers();
      motion.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [clearTimers, interrupt, run]);

  function reset() {
    introPlayed.current = true;
    clearTimers();
    setPlayback(ready);
    setAnnouncement("");
  }

  function inspect(index: number) {
    reset();
    setPlayback({ step: index, status: "inspecting" });
    const checkpoint = scenario.checkpoints[index];
    setAnnouncement(`${checkpoint.label}. ${checkpoint.description}`);
  }

  const checkpoint = scenario.checkpoints[step];
  const isIssue = status === "failed" || ((running || status === "paused") && alternate && step === scenario.alternate.checkpoint);
  const result = status === "passed" ? scenario.success : isIssue ? scenario.alternate : checkpoint;

  return (
    <section ref={rootRef} className="request-lens" aria-labelledby={titleId} data-flow={scenario.id} data-status={status} style={{ "--lens-stage-duration": `${stageDuration}ms` } as CSSProperties}>
      <header className="lens-header">
        <h2 id={titleId}>Engineering playground</h2>
        <span>Simulated flows</span>
      </header>

      <div className="lens-scenarios" role="group" aria-label="Choose a project flow">
        {scenarios.map((flow, index) => (
          <button key={flow.id} type="button" aria-pressed={index === selected} onClick={() => {
            if (index === selected) return;
            reset();
            setSelected(index);
            setAlternate(false);
          }}>{flow.label}</button>
        ))}
      </div>

      <div className="lens-board">
        <div className="lens-input"><span>Input</span><code>{alternate ? scenario.alternate.input : scenario.input}</code></div>
        <PipelineDiagram scenario={scenario} playback={playback} alternate={alternate} onInspect={inspect} />
      </div>

      <div className="lens-readout">
        <div className="lens-readout-heading">
          <code>{status === "ready" ? "Ready for input" : result.event}</code>
          {status !== "ready" && <span className="lens-status">{statusLabels[status]}</span>}
        </div>
        <p>{status === "ready" ? "Run the flow or select any checkpoint to see what it does." : result.description}</p>
      </div>

      <div className="lens-controls">
        <button className="lens-run" type="button" onClick={() => {
          if (running) {
            interrupt();
            setAnnouncement("Flow stopped.");
          } else {
            run(scenario, alternate);
          }
        }}><RunIcon size={15} aria-hidden="true" />{running ? "Stop flow" : canRun ? "Run flow" : "Replay flow"}</button>
        <label className="lens-alternate">
          <input type="checkbox" checked={alternate} onChange={event => { reset(); setAlternate(event.target.checked); }} />
          {scenario.alternate.label}
        </label>
        <a className="lens-project" href={scenario.href}>View {scenario.project}</a>
      </div>
      <p className="sr-only" role="status" aria-atomic="true">{announcement}</p>
    </section>
  );
}
