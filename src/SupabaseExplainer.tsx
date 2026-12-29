import React from "react";
import { ThreeScene } from "./ThreeScene";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_FRAMES = 78 * VIDEO_FPS;

type Props = { preview?: boolean };

const C = {
  bg: "#07111F",
  panel: "#101F32",
  panel2: "#142941",
  green: "#3ECF8E",
  mint: "#A7F3D0",
  white: "#F4F7FB",
  muted: "#A8B7C9",
  blue: "#65A9FF",
  yellow: "#FFD166",
  red: "#FF7B7B",
};

const scenes = [
  { from: 0, duration: 7, eyebrow: "BACKEND, EXPLAINED", title: "Supabase is\nmore than a\ndatabase.", tag: "LET'S BREAK IT DOWN", kind: "hero" },
  { from: 7, duration: 8, eyebrow: "THE REAL-WORLD EXAMPLE", title: "College assignment\nsubmission app", tag: "STUDENTS · FACULTY · PDFs", kind: "app" },
  { from: 15, duration: 10, eyebrow: "01 · AUTHENTICATION", title: "Who is making\nthis request?", tag: "SUPABASE AUTH → JWT", kind: "auth" },
  { from: 25, duration: 11, eyebrow: "02 · DATABASE + RLS", title: "Save the work.\nProtect the data.", tag: "POSTGRESQL + ROW LEVEL SECURITY", kind: "database" },
  { from: 36, duration: 9, eyebrow: "03 · FILE STORAGE", title: "PDFs go into\nstorage buckets.", tag: "SUPABASE STORAGE", kind: "storage" },
  { from: 45, duration: 10, eyebrow: "04 · EDGE FUNCTIONS", title: "Run custom\nserver-side logic.", tag: "TYPESCRIPT → EMAIL API", kind: "function" },
  { from: 55, duration: 13, eyebrow: "PUT THE PIECES TOGETHER", title: "One connected\nbackend toolkit.", tag: "AUTH · DATABASE · STORAGE · FUNCTIONS", kind: "summary" },
  { from: 68, duration: 10, eyebrow: "SUPABASE EXPLAINED", title: "Much more than\njust a database.", tag: "BUILD SOMETHING REAL", kind: "end" },
];

const fadeUp = (frame: number, start = 0) => ({
  opacity: interpolate(frame, [start, start + 12], [0, 1], { extrapolateRight: "clamp" }),
  transform: `translateY(${interpolate(frame, [start, start + 12], [34, 0], { extrapolateRight: "clamp" })}px)`,
});

const Pill: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = C.green }) => (
  <div style={{ border: `1px solid ${color}66`, color, padding: "13px 22px", borderRadius: 999, fontSize: 23, fontWeight: 800, letterSpacing: 1.5, display: "inline-flex" }}>{children}</div>
);

const MiniCard: React.FC<{ title: string; subtitle: string; icon: string; accent?: string }> = ({ title, subtitle, icon, accent = C.green }) => (
  <div style={{ background: C.panel, border: "1px solid #29415A", borderRadius: 28, padding: 28, display: "flex", alignItems: "center", gap: 22, width: "100%" }}>
    <div style={{ width: 76, height: 76, borderRadius: 22, background: `${accent}20`, color: accent, display: "grid", placeItems: "center", fontSize: 38, fontWeight: 900 }}>{icon}</div>
    <div><div style={{ color: C.white, fontSize: 30, fontWeight: 800 }}>{title}</div><div style={{ color: C.muted, fontSize: 22, marginTop: 7 }}>{subtitle}</div></div>
  </div>
);

const Visual: React.FC<{ kind: string; frame: number }> = ({ kind, frame }) => {
  const pulse = 1 + Math.sin(frame / 8) * 0.025;
  if (kind === "hero") return <div style={{ transform: `scale(${pulse})`, display: "grid", placeItems: "center", width: 390, height: 390, borderRadius: 100, background: "linear-gradient(145deg,#173D36,#102D42)", border: "2px solid #3ECF8E88", boxShadow: "0 0 100px #3ECF8E22", color: C.green, fontSize: 180, fontWeight: 900 }}>S</div>;
  if (kind === "app") return <div style={{ width: "100%", background: C.panel, border: "1px solid #29415A", borderRadius: 34, padding: 30, transform: `scale(${pulse})` }}><div style={{ color: C.muted, fontSize: 21, marginBottom: 22 }}>STUDENT DASHBOARD</div><MiniCard title="Data Structures" subtitle="Assignment 04 · Due Friday" icon="PDF" accent={C.blue}/><div style={{ height: 16 }}/><MiniCard title="Web Technology" subtitle="Assignment 02 · Submitted" icon="✓"/><div style={{ color: C.green, fontSize: 23, marginTop: 26, fontWeight: 800 }}>2 assignments · 1 pending</div></div>;
  if (kind === "auth") return <div style={{ width: "100%", display: "grid", gap: 18 }}><MiniCard title="College email" subtitle="student@college.edu" icon="@" accent={C.blue}/><div style={{ textAlign: "center", color: C.green, fontSize: 34 }}>↓ verify identity ↓</div><MiniCard title="JWT access token" subtitle="Request identity verified" icon="✓"/></div>;
  if (kind === "database") return <div style={{ width: "100%", display: "grid", gap: 18 }}><MiniCard title="PostgreSQL" subtitle="Assignment details saved" icon="DB" accent={C.blue}/><div style={{ display: "flex", justifyContent: "center", color: C.green, fontSize: 30, fontWeight: 900 }}>RLS POLICIES</div><div style={{ display: "flex", gap: 16 }}><div style={{ flex: 1 }}><MiniCard title="Student A" subtitle="Own submission" icon="A"/></div><div style={{ flex: 1 }}><MiniCard title="Student B" subtitle="Own submission" icon="B" accent={C.yellow}/></div></div></div>;
  if (kind === "storage") return <div style={{ display: "flex", alignItems: "center", gap: 20, background: C.panel, border: "1px solid #29415A", borderRadius: 34, padding: 34, width: "100%" }}><div style={{ fontSize: 88, color: C.yellow }}>▤</div><div><div style={{ color: C.white, fontSize: 34, fontWeight: 900 }}>assignments/</div><div style={{ color: C.muted, fontSize: 24, marginTop: 12 }}>week-04.pdf</div><Pill color={C.yellow}>BUCKET + POLICIES</Pill></div></div>;
  if (kind === "function") return <div style={{ width: "100%", background: "#091827", border: "1px solid #29415A", borderRadius: 30, padding: 30, fontFamily: "monospace", fontSize: 24, lineHeight: 1.8, color: C.mint }}><div style={{ color: C.muted }}>// server-side TypeScript</div><div>await emailService.send(</div><div style={{ paddingLeft: 26, color: C.yellow }}>"Faculty notification"</div><div>);</div><div style={{ marginTop: 20, color: C.green }}>Edge Function → Email API ✓</div></div>;
  if (kind === "summary") return <div style={{ width: "100%", display: "grid", gap: 16 }}><MiniCard title="Auth" subtitle="Verify the student" icon="01"/><MiniCard title="PostgreSQL + RLS" subtitle="Store and protect records" icon="02" accent={C.blue}/><MiniCard title="Storage" subtitle="Keep uploaded PDFs" icon="03" accent={C.yellow}/><MiniCard title="Edge Functions" subtitle="Run custom backend logic" icon="04" accent={C.red}/></div>;
  return <div style={{ width: 330, height: 330, borderRadius: 90, border: "2px solid #3ECF8E88", display: "grid", placeItems: "center", color: C.green, fontSize: 150, fontWeight: 900, boxShadow: "0 0 90px #3ECF8E22" }}>S</div>;
};

const Scene: React.FC<{ scene: typeof scenes[number] }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame;
  const intro = fadeUp(local, 4);
  const visual = fadeUp(local, 15);
  return (
    <AbsoluteFill style={{ background: C.bg, padding: "112px 72px 90px", fontFamily: "Inter, Arial, sans-serif", color: C.white, justifyContent: "space-between" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 12, background: "#172B3D" }}><div style={{ height: "100%", width: `${Math.min(100, ((scene.from * fps + frame) / VIDEO_FRAMES) * 100)}%`, background: C.green }}/></div>
      <div style={{ ...intro }}>
        <div style={{ color: C.green, fontSize: 22, fontWeight: 900, letterSpacing: 4, marginBottom: 34 }}>{scene.eyebrow}</div>
        <div style={{ fontSize: scene.kind === "hero" || scene.kind === "end" ? 76 : 66, lineHeight: 1.08, fontWeight: 900, letterSpacing: -2, whiteSpace: "pre-line" }}>{scene.title}</div>
        <div style={{ marginTop: 28 }}><Pill>{scene.tag}</Pill></div>
      </div>
      <div style={{ ...visual, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", minHeight: 620 }}>
        <ThreeScene kind={scene.kind} frame={frame}/>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: C.muted, fontSize: 21, letterSpacing: 2 }}>
        <span>ABHINAV EXPLAINS</span><span>SUPABASE · {String(scenes.indexOf(scene) + 1).padStart(2, "0")}/08</span>
      </div>
    </AbsoluteFill>
  );
};

export const SupabaseExplainer: React.FC<Props> = ({ preview = false }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {scenes.map((scene) => (
        <Sequence key={scene.kind} from={scene.from * fps} durationInFrames={scene.duration * fps}>
          <Scene scene={scene}/>
        </Sequence>
      ))}
      {!preview && <Audio src={staticFile("audio/supabase-tenglish.mp3")} volume={1}/>}
    </AbsoluteFill>
  );
};
