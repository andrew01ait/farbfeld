"use client";

import {useEffect, useRef, useState} from "react";
import sample from "../lib/sample-match.json";
import { replayController } from "../lib/sample-replay";

const letters = [..."ABCDEFGHIJKLMNO"];

type ReplayState = {index:number;active:boolean;animate:boolean};

export function LandingSampleMatch() {
  const view=useRef<HTMLElement>(null);
  const controller=useRef<ReturnType<typeof replayController>>(null);
  const [step,setStep]=useState<ReplayState|null>(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const card=view.current;
    if(!card)return;
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const replay=replayController({
      length:sample.moves.length,reduced:motion.matches,
      render:setStep,schedule:window.setTimeout.bind(window),clear:window.clearTimeout.bind(window),
    });
    controller.current=replay;
    const visibility=()=>replay.pageVisible(!document.hidden);
    const preference=()=>replay.reduce(motion.matches);
    visibility();
    document.addEventListener("visibilitychange",visibility);
    motion.addEventListener("change",preference);
    const watcher=typeof IntersectionObserver!=="undefined"
      ? new IntersectionObserver(([entry])=>replay.visibility(entry.isIntersecting&&entry.intersectionRatio>=.18),{threshold:.18})
      : null;
    watcher?.observe(card);
    setReady(true);
    return ()=>{
      watcher?.disconnect();
      document.removeEventListener("visibilitychange",visibility);
      motion.removeEventListener("change",preference);
      replay.stop();
      controller.current=null;
    };
  },[]);
  const index=step?.index??sample.moves.length;
  const shown=sample.moves[index-1], marked=sample.names.map((_, pid)=>new Set(sample.moves.slice(0,index).filter(move=>move.pid===pid).flatMap(move=>move.cells)));
  const control=step?.active?"Pausieren":step&&index<sample.moves.length?"Weiter":step?"Noch einmal":"Abspielen";
  const toggle=()=>{
    controller.current?.toggle();
    if(typeof IntersectionObserver==="undefined")controller.current?.visibility(true);
  };
  return (
    <figure ref={view} className="sample-match" data-sample-match data-playing={String(!!step?.animate)} aria-labelledby="sample-title">
      <div className="sample-head">
        <div>
          <p className="section-label">Classic · Zwei Personen</p>
          <h3 id="sample-title">Die ersten sechs Züge</h3>
        </div>
        <button type="button" className="sample-control" data-sample-control hidden={!ready} onClick={toggle}>{control}</button>
      </div>
      <div className="sample-playing" data-sample-status aria-hidden="true">
        <span className="sample-counter" data-sample-counter>{!step?"Spielausschnitt":shown?`Runde ${shown.round} · Zug ${index}/${sample.moves.length}`:"Start"}</span>
        <span>{!step?"Nach Runde 3: Beide haben verschiedene Farbgruppen angekreuzt.":shown?`${sample.names[shown.pid]} kreuzt ${shown.cells.length} Felder an. ${shown.label} · ${shown.cells.length}`:"Zwei leere Blätter. Der erste Zug beginnt in Spalte H."}</span>
      </div>
      <div className="sample-boards" aria-hidden="true">
        {sample.names.map((name, pid) => (
          <div className={`sample-board${step&&shown?.pid===pid?" is-current":""}`} key={name} data-sample-board={pid}>
            <div className="sample-board-title"><strong>{name}</strong><span>{marked[pid].size} Kreuze</span></div>
            <div className="sample-grid">
              {letters.map(letter => <span className={letter === "H" ? "sample-anchor" : ""} key={letter}>{letter}</span>)}
              {sample.board.map((color, i) => <span key={i} data-square={i} className={`sample-square sample-${color}${marked[pid].has(i)?" marked":""}${step&&shown?.pid===pid&&shown.cells.includes(i)?" just-marked":""}`}>{sample.stars.includes(i)?"★":""}</span>)}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="sample-caption">Ausschnitt aus einer Classic-Partie: Anna beginnt mit vier gelben Feldern in Spalte H und daneben; Ben spielt vier blaue. Danach bauen beide ihre Farbgruppen weiter aus.</figcaption>
    </figure>
  );
}
