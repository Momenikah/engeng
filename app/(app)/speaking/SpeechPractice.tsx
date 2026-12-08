"use client";
import { useEffect, useRef, useState } from "react";
import { KOKORO_VOICES, TTS_MAX_TEXT } from "@/lib/tts";
export default function SpeechPractice({ kokoroConfigured }: { kokoroConfigured: boolean }) {
  const [engine, setEngine] = useState("browser");
  const [text, setText] = useState("Hello! Welcome to Podcast Bahasa. Let's practice speaking together.");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voice, setVoice] = useState("");
  const [kokoroVoice, setKokoroVoice] = useState("af_heart");
  const [speed, setSpeed] = useState(1);
  const [busy, setBusy] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState("");
  const [audio, setAudio] = useState("");
  const audioUrl = useRef("");
  const player = useRef<HTMLAudioElement>(null);
  const pending = useRef<AbortController | null>(null);
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    const update = () => setVoices(synth.getVoices());
    update(); synth.addEventListener("voiceschanged", update);
    return () => { synth.cancel(); synth.removeEventListener("voiceschanged", update); };
  }, []);
  useEffect(() => () => { pending.current?.abort(); if (audioUrl.current) URL.revokeObjectURL(audioUrl.current); }, []);
  function stop() { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); player.current?.pause(); setSpeaking(false); }
  async function play() {
    stop(); setError("");
    if (audioUrl.current) { URL.revokeObjectURL(audioUrl.current); audioUrl.current = ""; setAudio(""); }
    if (engine === "browser") {
      const selected = voices.find(v => v.voiceURI === voice) ?? voices.find(v => v.lang.startsWith("en")) ?? voices[0];
      if (!selected) { setError("Tidak ada suara perangkat tersedia. Pasang suara bahasa pada perangkat atau gunakan Kokoro."); return; }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = selected; utterance.lang = selected.lang; utterance.rate = speed;
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = e => { setSpeaking(false); if (e.error !== "interrupted" && e.error !== "canceled") setError("Suara gagal diputar. Coba suara lain."); };
      setSpeaking(true); window.speechSynthesis.speak(utterance); return;
    }
    setBusy(true); pending.current = new AbortController();
    try {
      const response = await fetch("/api/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, voice: kokoroVoice, speed }), signal: pending.current.signal });
      if (!response.ok) { const result = await response.json(); throw Error(result.error); }
      const blob = await response.blob();
      audioUrl.current = URL.createObjectURL(blob); setAudio(audioUrl.current);
    } catch (e) { if (!(e instanceof Error && e.name === "AbortError")) setError(e instanceof Error ? e.message : "Audio gagal dibuat."); }
    finally { setBusy(false); }
  }
  return <div className="card max-w-2xl space-y-5 p-6">
    <div><label className="label" htmlFor="tts-engine">Sumber suara</label><select id="tts-engine" className="input" value={engine} disabled={busy} onChange={e => { stop(); setEngine(e.target.value); }}><option value="browser">Suara perangkat</option><option value="kokoro" disabled={!kokoroConfigured}>Kokoro{!kokoroConfigured ? " — belum tersedia" : ""}</option></select><p className="muted mt-2 text-xs">Suara perangkat bergantung pada bahasa yang tersedia di browser; sebagian suara membutuhkan internet. Kokoro menyediakan unduhan MP3.</p></div>
    <div><label className="label" htmlFor="tts-voice">Suara dan bahasa</label><select id="tts-voice" className="input" value={engine === "browser" ? voice : kokoroVoice} disabled={busy} onChange={e => engine === "browser" ? setVoice(e.target.value) : setKokoroVoice(e.target.value)}>{engine === "browser" ? <><option value="">Otomatis (utamakan Inggris)</option>{voices.map(v => <option key={v.voiceURI} value={v.voiceURI}>{v.name} · {v.lang}</option>)}</> : KOKORO_VOICES.map(v => <option key={v.id} value={v.id}>{v.label}</option>)}</select></div>
    <div><label className="label" htmlFor="tts-text">Teks untuk dibacakan</label><textarea id="tts-text" className="input min-h-40" maxLength={TTS_MAX_TEXT} value={text} disabled={busy} onChange={e => setText(e.target.value)} /><p className="muted text-xs">{text.length}/{TTS_MAX_TEXT} karakter · Pilih suara yang sesuai bahasa teks.</p></div>
    <div><label className="label" htmlFor="tts-speed">Kecepatan: {speed.toFixed(1)}×</label><input id="tts-speed" type="range" min="0.5" max="1.5" step="0.1" value={speed} disabled={busy} onChange={e => setSpeed(Number(e.target.value))} className="w-full" /></div>
    <div className="flex flex-wrap gap-3"><button className="btn btn-primary" onClick={play} disabled={busy || !text.trim()}>{busy ? "Membuat audio…" : engine === "browser" ? "Dengarkan" : "Buat audio MP3"}</button>{speaking && <button className="btn btn-ghost" onClick={stop}>Hentikan</button>}{busy && <button className="btn btn-ghost" onClick={() => pending.current?.abort()}>Batalkan</button>}</div>
    {error && <p role="alert" className="alert alert-error">{error}</p>}
    {audio && <div className="space-y-3"><audio ref={player} controls src={audio} className="w-full" /><a href={audio} download="podcast-bahasa.mp3" className="btn btn-ghost">Unduh MP3</a></div>}
    <p className="muted text-xs" role="status">{speaking ? "Sedang membacakan teks…" : busy ? "Menyiapkan rekaman…" : "Audio sintetis untuk latihan; fitur ini tidak menilai pelafalanmu."}</p>
  </div>;
}
