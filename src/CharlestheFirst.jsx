import { useState } from "react";

const C = {
  bg: "#050508",
  card: "#0c0c12",
  cardBorder: "#1a1a28",
  text: "#d8d8e4",
  textMuted: "#7878a0",
  accent: "#4ade80",
  accentDim: "#22c55e",
  // Section colors
  intro: "#2dd4bf",
  ambient: "#6366f1",
  groove: "#8b5cf6",
  build: "#f59e0b",
  drop: "#ef4444",
  break_: "#06b6d4",
  peak: "#ec4899",
  chill: "#6ee7b7",
  outro: "#475569",
  // Element colors
  kick: "#ef4444",
  snare: "#f97316",
  hats: "#fbbf24",
  perc: "#a78bfa",
  sub: "#3b82f6",
  midBass: "#6366f1",
  pad: "#06b6d4",
  arp: "#10b981",
  lead: "#ec4899",
  vocal: "#f43f5e",
  texture: "#8b5cf6",
  fx: "#eab308",
  field: "#2dd4bf",
};

const trackData = [
  { name: "All Ways", bpm: 93, key: "A", mode: "min", dur: "3:11", album: "Chillage" },
  { name: "Azuré", bpm: 140, key: "F", mode: "maj", dur: "2:48", album: "Step/Time" },
  { name: "Balance", bpm: 144, key: "B", mode: "maj", dur: "2:54", album: "The Ascent" },
  { name: "Beacon", bpm: 135, key: "F", mode: "min", dur: "2:57", album: "The Reach" },
  { name: "Breathe", bpm: 120, key: "Eb", mode: "min", dur: "4:07", album: "No Dimmer" },
  { name: "Clarity", bpm: 82, key: "F", mode: "min", dur: "3:34", album: "The Ascent" },
  { name: "Consumed", bpm: 93, key: "D", mode: "maj", dur: "3:57", album: "The Ascent" },
  { name: "Crossing the Threshold", bpm: 78, key: "F", mode: "min", dur: "4:31", album: "The Ascent" },
  { name: "Ebb and Flow", bpm: 90, key: "C", mode: "min", dur: "3:54", album: "The Reach" },
  { name: "Figured U Out", bpm: 88, key: "E", mode: "min", dur: "3:21", album: "SOLUS" },
  { name: "Fleeting Memories", bpm: 142, key: "Bb", mode: "min", dur: "2:32", album: "The Reach" },
  { name: "For Now", bpm: 140, key: "C", mode: "maj", dur: "2:48", album: "SOLUS" },
  { name: "Foreboding Feeling", bpm: 128, key: "G#", mode: "min", dur: "2:41", album: "SOLUS" },
  { name: "Hair in the Wind", bpm: 140, key: "Eb", mode: "min", dur: "2:45", album: "The Reach" },
  { name: "Hang in There", bpm: 75, key: "E", mode: "min", dur: "2:40", album: "SOLUS" },
  { name: "Hopeful", bpm: 117, key: "D", mode: "maj", dur: "2:23", album: "SOLUS" },
  { name: "In Pieces", bpm: 146, key: "C", mode: "maj", dur: "3:32", album: "The Ascent" },
  { name: "Katana", bpm: 86, key: "Bb", mode: "min", dur: "3:54", album: "No Dimmer" },
  { name: "Learning 2 Pray", bpm: 86, key: "F", mode: "min", dur: "3:43", album: "SOLUS" },
  { name: "Mist (w/ CloZee)", bpm: 140, key: "D", mode: "min", dur: "3:30", album: "Single" },
  { name: "Opia", bpm: 100, key: "E", mode: "min", dur: "3:15", album: "Step/Time" },
  { name: "Prophecy", bpm: 80, key: "D", mode: "maj", dur: "3:00", album: "SOLUS" },
  { name: "To Depart, To Seek", bpm: 75, key: "C", mode: "maj", dur: "3:32", album: "SOLUS" },
  { name: "Void", bpm: 122, key: "A", mode: "min", dur: "2:49", album: "Single" },
  { name: "Won't Always Be", bpm: 140, key: "E", mode: "min", dur: "3:10", album: "The Ascent" },
  { name: "Raven", bpm: 82, key: "F", mode: "maj", dur: "3:20", album: "Otodayo" },
  { name: "Rich at Heart", bpm: 83, key: "Eb", mode: "maj", dur: "3:40", album: "Night Owl" },
  { name: "South Face", bpm: 70, key: "A", mode: "min", dur: "3:15", album: "The Ascent" },
  { name: "The Undoing (w/ kLL sMTH)", bpm: 140, key: "F", mode: "min", dur: "2:55", album: "SOLUS" },
  { name: "Unseen", bpm: 140, key: "G", mode: "min", dur: "3:05", album: "The Ascent" },
];

// Framework A: The Atmospheric Half-Time Banger (his signature)
const fwA = {
  name: "The Atmospheric Half-Time Banger",
  desc: "His signature form. Half-time drums at 70-75 BPM (140-150 double-time), nature textures, melodic intro that gives way to heavy sub bass and glitchy sound design. Beauty and aggression in balance.",
  bpm: "70-75 (140-150 dt)",
  totalBars: 96,
  sections: [
    { type: "ambient", bars: 8, label: "AMBIENT INTRO", notes: "Field recording (birds, water, wind). No drums. Pad or pluck enters slowly. Reverb-heavy. Sets the scene like entering a forest." },
    { type: "groove", bars: 8, label: "GROOVE ENTER", notes: "Half-time kick + snare enters. Deep sub bass. Hats with swing. Melodic pluck continues. Texture layers fill stereo field." },
    { type: "build", bars: 4, label: "BUILD A", notes: "Riser (reversed pad or noise sweep). Elements strip except bass + riser. Vocal chop or pitched vocal fragment teases." },
    { type: "drop", bars: 16, label: "DROP A", notes: "Full bass drops. Multiple bass timbres alternate (sub + mid-range wub). Glitchy percussion. Lead melody or arp. Field recordings persist underneath." },
    { type: "break_", bars: 8, label: "BREAK", notes: "Drums drop. Pad + vocal exposed. Melodic motif stripped to essence. Reversed elements. Breathing room. Longest emotional moment." },
    { type: "build", bars: 4, label: "BUILD B", notes: "Drum fill builds. Sub rumble. Riser. Vocal chop repeats. Last bar: silence or single hit." },
    { type: "peak", bars: 16, label: "DROP B / PEAK", notes: "Heavier bass variant. New bass timbre or modulation. Additional percussion layer. Counter-melody. Maximum controlled chaos." },
    { type: "groove", bars: 16, label: "GROOVE OUT", notes: "Energy settles. Bass simplifies. Lead melody returns softly. Elements strip every 4 bars." },
    { type: "outro", bars: 16, label: "AMBIENT OUTRO", notes: "Back to field recordings. Pad tail fades. Maybe a final melodic fragment. Return to nature." },
  ],
  elements: [
    { name: "Field Rec.", color: C.field, pattern: [1,0,0,0,0,1,0,0,1] },
    { name: "Kick", color: C.kick, pattern: [0,1,0,1,0,0,1,1,0] },
    { name: "Snare", color: C.snare, pattern: [0,1,0,1,0,0,1,1,0] },
    { name: "Hats", color: C.hats, pattern: [0,1,0,1,0,0,1,1,0] },
    { name: "Perc/Glitch", color: C.perc, pattern: [0,0,0,1,0,0,1,0,0] },
    { name: "Sub Bass", color: C.sub, pattern: [0,1,1,1,0,1,1,1,0] },
    { name: "Mid Bass/Wub", color: C.midBass, pattern: [0,0,0,1,0,0,1,0,0] },
    { name: "Pad", color: C.pad, pattern: [1,1,0,1,1,0,1,0,1] },
    { name: "Pluck/Lead", color: C.lead, pattern: [1,1,0,0,1,0,0,1,0] },
    { name: "Vocal Frag", color: C.vocal, pattern: [0,0,1,0,1,1,1,0,0] },
    { name: "FX/Risers", color: C.fx, pattern: [0,0,1,0,0,1,0,0,0] },
  ]
};

// Framework B: The Lo-Fi Downtempo Journey
const fwB = {
  name: "The Lo-Fi Downtempo Journey",
  desc: "Slower, more introspective. Hip-hop influenced drums at 75-90 BPM (not double-time). Emphasis on chord progressions, soft bass, poetic vocal samples. Think SOLUS-era.",
  bpm: "75-90",
  totalBars: 80,
  sections: [
    { type: "ambient", bars: 8, label: "OPENING", notes: "Tape hiss, field recording, or reversed pad. Single chord or drone. Could include a spoken word snippet or whispered vocal." },
    { type: "groove", bars: 16, label: "VERSE A", notes: "Lo-fi drums enter: soft kick, snap/clap, shaker. Chord progression established. Warm bass. Plucked melody. Slight vinyl crackle texture." },
    { type: "build", bars: 4, label: "TRANSITION", notes: "Brief drum dropout. Pad swells. Maybe a pitched-up vocal or reversed hit. Leads into heavier section." },
    { type: "drop", bars: 16, label: "VERSE B / DROP", notes: "Fuller drums. Sub bass more present. Additional melodic layer (second pluck or arp). More active hi-hats. Glitchy textures in background." },
    { type: "break_", bars: 8, label: "BRIDGE", notes: "Drums simplify or drop. New chord progression or key modulation. Vocal sample as emotional anchor. Sparse and open." },
    { type: "groove", bars: 16, label: "FINAL VERSE", notes: "Return to main groove with slight variations. New percussion element. Melody varies from earlier. Gradual energy decline." },
    { type: "outro", bars: 12, label: "OUTRO", notes: "Elements fade. Final chord rings out with long reverb. Field recording returns. Tape stops." },
  ],
  elements: [
    { name: "Field/Tape", color: C.field, pattern: [1,0,0,0,0,0,1] },
    { name: "Kick", color: C.kick, pattern: [0,1,0,1,0,1,0] },
    { name: "Snap/Clap", color: C.snare, pattern: [0,1,0,1,0,1,0] },
    { name: "Shaker/Hat", color: C.hats, pattern: [0,1,0,1,0,1,0] },
    { name: "Sub Bass", color: C.sub, pattern: [0,1,1,1,0,1,0] },
    { name: "Warm Pad", color: C.pad, pattern: [1,1,0,1,1,1,1] },
    { name: "Pluck/Melody", color: C.lead, pattern: [0,1,0,1,0,1,0] },
    { name: "Arp/Texture", color: C.arp, pattern: [0,0,0,1,0,0,0] },
    { name: "Vocal Sample", color: C.vocal, pattern: [1,0,0,0,1,0,0] },
    { name: "FX", color: C.fx, pattern: [0,0,1,0,0,0,1] },
  ]
};

// Framework C: The Psychedelic Bass Odyssey
const fwC = {
  name: "The Psychedelic Bass Odyssey",
  desc: "More aggressive, festival-ready. 140-150 BPM (70-75 half-time). Multiple bass timbres cycling. Tribal percussion. Think 'Won't Always Be', 'Balance', 'In Pieces'.",
  bpm: "140-150 (70-75 ht)",
  totalBars: 112,
  sections: [
    { type: "ambient", bars: 4, label: "INTRO", notes: "Short atmospheric intro. Textural noise or reversed cymbal. Dark drone." },
    { type: "groove", bars: 8, label: "GROOVE A", notes: "Half-time kick and snare. Active hi-hat pattern (16th notes with variation). Sub bass establishes root. Dark arp or pluck." },
    { type: "build", bars: 4, label: "BUILD A", notes: "Snare roll builds. Riser. Bass notes ascend. Filter sweep on pad." },
    { type: "drop", bars: 16, label: "DROP A", notes: "HEAVY. Multiple bass sounds cycling every 1-2 bars (sub, mid growl, hollow wub, reese). Glitch percussion accents. Tribal toms. Lead melody cutting through chaos." },
    { type: "break_", bars: 4, label: "MINI BREAK", notes: "Quick 4-bar pause. Just pad + single vocal hit. Builds anticipation for Drop B." },
    { type: "drop", bars: 16, label: "DROP B", notes: "New bass timbre rotation. Different rhythmic pattern on bass. Additional percussion layer (bongos or shakers). Melody variation." },
    { type: "break_", bars: 8, label: "MAIN BREAK", notes: "Extended break. Atmospheric. Pad + melody exposed. Vocal fragment or spoken word. Nature sounds return. Emotional reset." },
    { type: "build", bars: 4, label: "BUILD B", notes: "Massive riser. All elements building. Drum fill accelerates. Vocal chop stutters." },
    { type: "peak", bars: 16, label: "PEAK DROP", notes: "Maximum everything. Heaviest bass. All percussion firing. Both arps/melodies active. Controlled chaos at its peak." },
    { type: "groove", bars: 16, label: "RIDE OUT", notes: "Energy gradually descends. Bass simplifies. Elements strip. Groove settles." },
    { type: "outro", bars: 16, label: "OUTRO", notes: "Back to atmosphere. Long reverb tails. Field recording. Peaceful resolution." },
  ],
  elements: [
    { name: "Field/Atmos", color: C.field, pattern: [1,0,0,0,0,0,1,0,0,0,1] },
    { name: "Kick", color: C.kick, pattern: [0,1,0,1,0,1,0,0,1,1,0] },
    { name: "Snare", color: C.snare, pattern: [0,1,1,1,0,1,0,1,1,1,0] },
    { name: "Hats (16th)", color: C.hats, pattern: [0,1,0,1,0,1,0,0,1,1,0] },
    { name: "Tribal Perc", color: C.perc, pattern: [0,0,0,1,0,1,0,0,1,0,0] },
    { name: "Sub Bass", color: C.sub, pattern: [0,1,1,1,0,1,0,1,1,1,0] },
    { name: "Mid Bass A", color: C.midBass, pattern: [0,0,0,1,0,0,0,0,1,0,0] },
    { name: "Mid Bass B", color: "#818cf8", pattern: [0,0,0,0,0,1,0,0,1,0,0] },
    { name: "Pad", color: C.pad, pattern: [1,1,0,0,0,0,1,0,0,0,1] },
    { name: "Lead/Pluck", color: C.lead, pattern: [0,0,0,1,0,1,1,0,1,1,0] },
    { name: "Vocal", color: C.vocal, pattern: [0,0,0,0,1,0,1,1,0,0,0] },
    { name: "FX/Risers", color: C.fx, pattern: [0,0,1,0,0,0,0,1,0,0,0] },
  ]
};

const frameworks = [fwA, fwB, fwC];

function Section({ children, title, subtitle }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <h2 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, letterSpacing: 4, textTransform: "uppercase", color: C.accent, marginBottom: 4, fontWeight: 600 }}>{title}</h2>
      {subtitle && <p style={{ color: C.textMuted, fontSize: 13, marginBottom: 20, lineHeight: 1.6, fontFamily: "'IBM Plex Sans', sans-serif" }}>{subtitle}</p>}
      {children}
    </div>
  );
}

function ArrangementMap({ framework }) {
  const totalBars = framework.sections.reduce((s, x) => s + x.bars, 0);
  const [hSec, setHSec] = useState(null);
  const [hEl, setHEl] = useState(null);
  return (
    <div style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 8, padding: 20, marginBottom: 24, overflowX: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <div>
          <h3 style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 18, fontWeight: 700, color: C.text, marginBottom: 4 }}>{framework.name}</h3>
          <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: C.textMuted, maxWidth: 600, lineHeight: 1.5 }}>{framework.desc}</p>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.accent, background: `${C.accent}15`, padding: "4px 10px", borderRadius: 4 }}>{framework.bpm} BPM</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.textMuted, background: C.cardBorder, padding: "4px 10px", borderRadius: 4 }}>{totalBars} BARS</span>
        </div>
      </div>
      <div style={{ display: "flex", width: "100%", minWidth: 600, height: 44, borderRadius: 6, overflow: "hidden", marginBottom: 4 }}>
        {framework.sections.map((s, i) => {
          const pct = (s.bars / totalBars) * 100;
          const color = C[s.type] || C.accent;
          return (
            <div key={i} onMouseEnter={() => setHSec(i)} onMouseLeave={() => setHSec(null)} style={{ width: `${pct}%`, minWidth: 1, background: hSec === i ? color : `${color}bb`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.15s", borderRight: i < framework.sections.length - 1 ? `1px solid ${C.bg}` : "none", transform: hSec === i ? "scaleY(1.1)" : "scaleY(1)" }}>
              {pct > 5 && <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: "#fff", fontWeight: 600, letterSpacing: 0.5, whiteSpace: "nowrap" }}>{s.label}</span>}
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", width: "100%", minWidth: 600, marginBottom: 12 }}>
        {framework.sections.map((s, i) => <div key={i} style={{ width: `${(s.bars / totalBars) * 100}%`, textAlign: "center" }}><span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: C.textMuted }}>{s.bars}b</span></div>)}
      </div>
      {hSec !== null && (
        <div style={{ background: `${C.bg}ee`, border: `1px solid ${C[framework.sections[hSec].type] || C.accent}50`, borderRadius: 6, padding: "10px 14px", marginBottom: 12 }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C[framework.sections[hSec].type] || C.accent, fontWeight: 600 }}>{framework.sections[hSec].label} / {framework.sections[hSec].bars} bars</span>
          <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: C.text, marginTop: 4, lineHeight: 1.6 }}>{framework.sections[hSec].notes}</p>
        </div>
      )}
      <div style={{ marginTop: 8 }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.textMuted, letterSpacing: 2 }}>ELEMENT PRESENCE MAP</span>
        <div style={{ marginTop: 8 }}>
          {framework.elements.map((el, ei) => (
            <div key={ei} onMouseEnter={() => setHEl(ei)} onMouseLeave={() => setHEl(null)} style={{ display: "flex", alignItems: "center", marginBottom: 2, opacity: hEl !== null && hEl !== ei ? 0.3 : 1, transition: "opacity 0.15s" }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: el.color, width: 90, flexShrink: 0, textAlign: "right", paddingRight: 10 }}>{el.name}</span>
              <div style={{ display: "flex", flex: 1, minWidth: 500, height: 16, borderRadius: 3, overflow: "hidden" }}>
                {el.pattern.map((a, si) => <div key={si} style={{ width: `${(framework.sections[si]?.bars || 0) / totalBars * 100}%`, minWidth: 1, background: a ? `${el.color}88` : `${C.cardBorder}44`, borderRight: si < el.pattern.length - 1 ? `1px solid ${C.bg}` : "none" }} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SoundDesignGuide({ title, steps, color }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 8, marginBottom: 8, overflow: "hidden" }}>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", background: "none", border: "none", cursor: "pointer", color: C.text }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: color || C.accent, fontWeight: 600 }}>{title}</span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, color: C.textMuted }}>{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div style={{ padding: "0 16px 16px" }}>
          {steps.map((step, i) => (
            <div key={i} style={{ display: "flex", gap: 12, marginBottom: 10, paddingLeft: 8, borderLeft: `2px solid ${color || C.accent}30` }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: color || C.accent, fontWeight: 700, width: 24, flexShrink: 0 }}>{i + 1}.</span>
              <div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.text, fontWeight: 600 }}>{step.title}</span>
                <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: C.textMuted, marginTop: 2, lineHeight: 1.6 }}>{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const tabs = [
  { id: "overview", label: "OVERVIEW" },
  { id: "arrangement", label: "ARRANGEMENT" },
  { id: "sounddesign", label: "SOUND DESIGN" },
  { id: "bassguide", label: "BASS RECIPES" },
  { id: "fx", label: "FX + MIX" },
  { id: "catalog", label: "CATALOG" },
];

export default function CharlestheFirst() {
  const [activeTab, setActiveTab] = useState("overview");

  const bpmBuckets = {};
  trackData.forEach(t => {
    const b = t.bpm <= 95 ? "70-95" : t.bpm <= 125 ? "96-125" : "126-150";
    bpmBuckets[b] = (bpmBuckets[b] || 0) + 1;
  });

  const halfTimeBuckets = {};
  trackData.forEach(t => {
    const ht = t.bpm > 125 ? Math.round(t.bpm / 2) : t.bpm;
    const bucket = Math.floor(ht / 5) * 5;
    halfTimeBuckets[bucket] = (halfTimeBuckets[bucket] || 0) + 1;
  });
  const htSorted = Object.keys(halfTimeBuckets).map(Number).sort((a,b) => a - b);
  const htMax = Math.max(...Object.values(halfTimeBuckets));

  const keyCount = {};
  trackData.forEach(t => { const l = `${t.key} ${t.mode}`; keyCount[l] = (keyCount[l] || 0) + 1; });
  const keySorted = Object.entries(keyCount).sort((a,b) => b[1] - a[1]);
  const keyMax = keySorted[0]?.[1] || 1;

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'IBM Plex Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: ${C.bg}; }
        ::-webkit-scrollbar-thumb { background: ${C.cardBorder}; border-radius: 3px; }
      `}</style>

      <div style={{ padding: "32px 24px 0", maxWidth: 1000, margin: "0 auto" }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 4, color: C.accent }}>PRODUCTION FRAMEWORK</span>
        <h1 style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 28, fontWeight: 700, color: C.text, lineHeight: 1.2 }}>CharlestheFirst</h1>
        <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 13, color: C.textMuted, marginTop: 6, lineHeight: 1.5, maxWidth: 660 }}>
          Experimental bass, atmospheric downtempo, psychedelic half-time. Complete production blueprint with Ableton + Pigments sound design walkthroughs. Also covers: Supertask, Potions, VCTRE, Of The Trees, CloZee.
        </p>
        <div style={{ display: "flex", gap: 0, marginTop: 24, borderBottom: `1px solid ${C.cardBorder}`, overflowX: "auto" }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: 1.5, padding: "10px 14px", background: "none", border: "none", color: activeTab === tab.id ? C.accent : C.textMuted, borderBottom: activeTab === tab.id ? `2px solid ${C.accent}` : "2px solid transparent", cursor: "pointer", whiteSpace: "nowrap" }}>{tab.label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "32px 24px 64px", maxWidth: 1000, margin: "0 auto" }}>

        {activeTab === "overview" && (<div>
          <Section title="TEMPO ANALYSIS" subtitle="CharlestheFirst writes in two zones: true low-tempo (70-95 BPM) for downtempo/lo-fi tracks, and double-time (140-150 BPM written, felt as 70-75 half-time) for his heavier bass tracks. The half-time feel is ALWAYS present. This chart normalizes all tempos to their half-time feel.">
            <div style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 8, padding: 20 }}>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 120, paddingTop: 20 }}>
                {htSorted.map(bpm => {
                  const count = halfTimeBuckets[bpm];
                  const h = (count / htMax) * 100;
                  const sweet = bpm >= 70 && bpm <= 90;
                  return (
                    <div key={bpm} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.textMuted, marginBottom: 4 }}>{count}</span>
                      <div style={{ width: "100%", maxWidth: 50, height: `${h}%`, minHeight: 4, background: sweet ? C.accent : `${C.accent}50`, borderRadius: "3px 3px 0 0" }} />
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: sweet ? C.text : C.textMuted, marginTop: 4 }}>{bpm}</span>
                    </div>
                  );
                })}
              </div>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: C.textMuted, marginTop: 8, textAlign: "center" }}>HALF-TIME FEEL BPM (all tracks normalized)</p>
              <div style={{ display: "flex", gap: 16, marginTop: 20, flexWrap: "wrap" }}>
                {[
                  { label: "SWEET SPOT", val: "70-90", sub: "Half-time feel BPM", accent: true },
                  { label: "DOWNTEMPO", val: "75-95", sub: "True BPM, lo-fi/chill tracks" },
                  { label: "BASS HEAVY", val: "140-150", sub: "Written BPM, half-time drums" },
                  { label: "AVG LENGTH", val: "2:30-4:00", sub: "Much shorter than club music" },
                ].map((item, i) => (
                  <div key={i} style={{ background: item.accent ? `${C.accent}10` : `${C.cardBorder}40`, padding: "10px 16px", borderRadius: 6, flex: 1, minWidth: 140 }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.textMuted, letterSpacing: 2 }}>{item.label}</span>
                    <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 20, color: item.accent ? C.accent : C.text, fontWeight: 700, marginTop: 4 }}>{item.val}</p>
                    <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, color: C.textMuted, marginTop: 2 }}>{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section title="KEY & SCALE DISTRIBUTION" subtitle="Minor keys dominate heavily. F minor is by far the most common root, followed by E minor, A minor, and C. These keys sit well in sub bass frequency ranges on sound systems.">
            <div style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 8, padding: 20 }}>
              {keySorted.map(([key, count]) => (
                <div key={key} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.textMuted, width: 60, textAlign: "right", flexShrink: 0 }}>{key}</span>
                  <div style={{ height: 14, width: `${(count / keyMax) * 100}%`, maxWidth: 300, minWidth: 8, background: key.includes("min") ? `${C.break_}99` : `${C.arp}77`, borderRadius: 3 }} />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.text }}>{count}</span>
                </div>
              ))}
              <div style={{ display: "flex", gap: 16, marginTop: 16, flexWrap: "wrap" }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.break_, background: `${C.break_}15`, padding: "4px 10px", borderRadius: 4 }}>MINOR: ~70%</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.arp, background: `${C.arp}15`, padding: "4px 10px", borderRadius: 4 }}>MAJOR: ~30%</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.textMuted, background: `${C.cardBorder}`, padding: "4px 10px", borderRadius: 4 }}>FAVORED SCALES: Natural Minor, Dorian, Pentatonic Minor</span>
              </div>
            </div>
          </Section>

          <Section title="SIGNATURE DNA" subtitle="What makes a CharlestheFirst track feel like a CharlestheFirst track.">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { label: "NATURE AS INSTRUMENT", desc: "Field recordings are not decoration. They are core compositional elements. Bird calls, running water, wind, forest ambiance, thunder. They open and close tracks and persist underneath drops." },
                { label: "BEAUTY + AGGRESSION", desc: "The defining tension. Lush melodic pads and delicate plucks coexist with heavy, distorted sub bass and glitchy textures. Neither element dominates. They are in constant conversation." },
                { label: "HALF-TIME EVERYTHING", desc: "Even at 140-150 BPM written tempo, drums are always felt in half-time (70-75). Kick on 1, snare on 3. This creates the characteristic slow, heavy, headnod groove." },
                { label: "HOLLOW / BUBBLY BASS", desc: "CloZee described his bass sounds as 'bubbly and rounded'. Unlike dubstep growls, CTF basses have a hollow, organic quality. Rounded midrange, not harsh or metallic." },
                { label: "HIP-HOP ROOTS", desc: "Drum programming comes from hip-hop. Swing, shuffle, ghost notes, soft velocity on hats. Lo-fi textures (vinyl, tape, bitcrushing). The groove always has bounce." },
                { label: "SHORT-FORM NARRATIVE", desc: "Tracks are 2:30 to 4:00. No fat. Every section serves the story. Albums flow as continuous journeys with tracks bleeding into each other. Think short film, not feature." },
                { label: "PSYCHEDELIC SPACE", desc: "Heavy use of delay, reverb, and stereo effects to create three-dimensional space. Sounds feel like they exist in a physical environment, not a flat mix." },
                { label: "CONTROLLED CHAOS", desc: "Drops feel chaotic but are meticulously arranged. Multiple bass timbres, glitch hits, and percussion are layered but each has its own space. Density without mud." },
              ].map((item, i) => (
                <div key={i} style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 8, padding: "12px 14px" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 2, color: C.accent }}>{item.label}</span>
                  <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: C.textMuted, marginTop: 6, lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="RELATED ARTISTS MAP" subtitle="Producers in the same sonic ecosystem. Study these alongside CTF for a complete picture of the genre.">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[
                { name: "Supertask", role: "Lab Group co-founder. Downtempo focus, melodic bass, intricate percussion.", style: "Slower, more meditative" },
                { name: "Potions", role: "Lab Group co-founder. Lo-fi, introspective, atmospheric bass.", style: "Warmest of the three" },
                { name: "VCTRE", role: "Deep bass, experimental. Cutting-edge sound design.", style: "Darker, more abstract" },
                { name: "Of The Trees", role: "Nature-inspired bass music. Heavy + beautiful.", style: "Forest bass aesthetic" },
                { name: "CloZee", role: "World bass fusion. Collaborated w/ CTF on 'The Mist'.", style: "More melodic, global" },
                { name: "Tipper", role: "Godfather of the scene. Ambient + IDM + bass.", style: "More complex, cerebral" },
              ].map((a, i) => (
                <div key={i} style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 8, padding: "10px 14px" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.accent, fontWeight: 600 }}>{a.name}</span>
                  <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, color: C.textMuted, marginTop: 4, lineHeight: 1.5 }}>{a.role}</p>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.text, marginTop: 4 }}>{a.style}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>)}

        {activeTab === "arrangement" && (<div>
          <Section title="ARRANGEMENT FRAMEWORKS" subtitle="Three frameworks covering CTF's range. Hover sections for detail. Note: bar counts are in the WRITTEN tempo (so at 140 BPM, 8 bars = ~14 seconds).">
            {frameworks.map((fw, i) => <ArrangementMap key={i} framework={fw} />)}
          </Section>
          <Section title="ARRANGEMENT RULES" subtitle="Principles consistent across CharlestheFirst's catalog.">
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                { rule: "4-BAR GRID (NOT 8)", detail: "Unlike club music's 8-bar grid, CTF often uses 4-bar phrases. Sections can be 4, 8, 12, or 16 bars. This tighter grid creates faster movement and keeps short tracks dense." },
                { rule: "NATURE BOOKENDS", detail: "Tracks almost always open and close with field recordings or ambient textures. This is the 'entering the forest / leaving the forest' narrative device." },
                { rule: "BASS TIMBRE CYCLING", detail: "In drops, the bass sound changes every 1-4 bars. Not just filter automation, but entirely different patches. Sub > mid growl > hollow wub > reese. This keeps the ear engaged." },
                { rule: "MELODY THROUGH CHAOS", detail: "Even in the heaviest drops, a melodic element (pluck, arp, or vocal) persists. It is the listener's anchor through the controlled chaos of the bass and percussion." },
                { rule: "DYNAMIC DRUMMING", detail: "Hi-hat patterns change constantly. Not a static loop. Velocity variation, ghost notes appearing and disappearing, occasional triplet fills. Like a real drummer playing." },
                { rule: "THE BREATH", detail: "Before every drop, there is a moment of near-silence or extreme sparseness: 1-2 bars of just a reverb tail or a single vocal hit. This 'breath' makes the impact of the drop massive." },
                { rule: "NO DJ INTROS/OUTROS", detail: "These are album/listening tracks, not DJ tools. Intros and outros are atmospheric, not percussion-based. No 32-bar kick-only intros." },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 16, padding: "8px 14px", background: i % 2 === 0 ? C.card : "transparent", borderRadius: 6 }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.accent, fontWeight: 700, width: 200, flexShrink: 0 }}>{item.rule}</span>
                  <span style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>{item.detail}</span>
                </div>
              ))}
            </div>
          </Section>
        </div>)}

        {activeTab === "sounddesign" && (<div>
          <Section title="COMPLETE SOUND PALETTE" subtitle="Every element category with descriptions, design approach, and which Ableton/Pigments tools to use.">
            {[
              { cat: "DRUMS", items: [
                { name: "Kick", desc: "Deep, round, not clicky. Hip-hop influenced. Often a processed 808 kick with a longer tail, or a layered acoustic kick with a sub layer. Should have WEIGHT, not just click. In Ableton: use Drum Rack. Layer a short acoustic kick (transient) with an 808 sub kick (body). Sidechain the sub layer to the transient for tightness.", color: C.kick },
                { name: "Snare/Clap", desc: "Snappy rimshot or clap on beat 3 (half-time). Often layered: a tight snap + a wider clap with reverb send. Sometimes uses pitched-down acoustic snare for that thick 'thwack'. Ghost snares on offbeats at low velocity for groove.", color: C.snare },
                { name: "Hi-Hats", desc: "THE most important groove element. 16th notes with heavy velocity variation. Not a loop. Program by hand. Include ghost notes (10-30% velocity), accent certain offbeats, vary the hat sound itself (open/closed/shaker). Swing 55-65%. In Ableton: use multiple hat samples on different pads, alternate between them.", color: C.hats },
                { name: "Percussion", desc: "Tribal toms, bongos, shakers, woodblocks. Often processed through reverb and delay. Fills between snare hits. Rim shots on offbeats. Foley percussion (sticks hitting things, finger snaps). Everything should feel organic, not programmed.", color: C.perc },
              ]},
              { cat: "BASS (THE CORE)", items: [
                { name: "Sub Bass", desc: "Pure, clean sub. Sine wave or triangle with slight saturation for harmonic content on smaller speakers. Sits at root note, occasionally walks to 5th or octave. Always present, even during mid-bass sections. In Pigments: Virtual Analog engine, sine oscillator, very slight wavefold for harmonics. No filter needed on sub.", color: C.sub },
                { name: "Hollow Wub", desc: "CTF's SIGNATURE sound. A bass that sounds hollow, like blowing across a bottle. Rounded midrange, no harsh high-end. In Pigments: Wavetable engine with a soft, rounded wavetable. Bandpass filter with moderate resonance, automated cutoff. LFO on pitch (subtle, 5-10 cents). Add Pigments' built-in reverb (short, just for body).", color: C.midBass },
                { name: "Bubbly Bass", desc: "Quick, percussive bass hits that have a 'bubble' quality. Short decay, round attack. In Pigments: Wavetable with fast amp envelope (Attack: 0ms, Decay: 200-400ms, Sustain: 0). Slight pitch envelope down (start 2-3 semitones high, drop to root). Bandpass filter. Layer with sub.", color: "#818cf8" },
                { name: "Reese Bass", desc: "Two detuned saws creating movement through phase cancellation. Dark, underwater quality. In Pigments: Virtual Analog, 2 saw oscillators detuned 5-15 cents apart. Low-pass filter at 400-600Hz. Slow LFO on filter cutoff. Add chorus for width.", color: "#6d28d9" },
                { name: "Growl/Wub (Heavier)", desc: "For peak drops. More distorted, aggressive. Still not as harsh as dubstep. In Pigments: Wavetable engine, aggressive wavetable. Wavefolding + Distortion module. Bandpass filter with LFO on cutoff (rate synced to 1/4 or 1/8). Resample in Ableton, then chop and sequence.", color: "#dc2626" },
              ]},
              { cat: "MELODIC", items: [
                { name: "Pluck", desc: "Short, bell-like pluck. The main melodic vehicle. Clean and gentle. In Pigments: Wavetable or Harmonic engine. Fast amp envelope (A: 0, D: 300-600ms, S: 0). Add delay (dotted 8th, 25% wet) and reverb (plate or hall, 40% wet). Can also use Ableton's Wavetable with similar settings.", color: C.lead },
                { name: "Pad", desc: "Lush, evolving, wide. Often two layers: one warm analog pad + one granular texture pad. Slow chord changes. In Pigments: Layer 1: Virtual Analog, saw + triangle, low-pass filter, long attack (500ms+), long release. Layer 2: Granular engine with a field recording or texture as source. Both through reverb and stereo widener.", color: C.pad },
                { name: "Arp/Sequence", desc: "Delicate, often pentatonic. Running 16th notes with varying velocity. Heavy delay creates rhythmic interest. In Pigments: Use the built-in sequencer/arpeggiator. Pluck-style sound. Randomize velocity in the sequencer. Route through dotted 8th delay.", color: C.arp },
              ]},
              { cat: "TEXTURE / FX / WORLD", items: [
                { name: "Field Recordings", desc: "ESSENTIAL. Record your own or use Splice/Freesound. Birds, water, rain, wind, thunder, forest ambiance. Process through reverb, filter, pitch shift. In Ableton: drop into an Audio track, use Auto Filter (HP at 200Hz to remove rumble), add Reverb, and automate volume to weave in and out.", color: C.field },
                { name: "Vocal Fragments", desc: "Chopped, pitched, granularized vocals. Not full sentences, single words or syllables. Ethereal, processed beyond recognition. In Pigments: Use Granular engine, load a vocal sample, set small grain size (20-50ms), randomize position. Play single notes. Or in Ableton: use Granulator II on a vocal sample.", color: C.vocal },
                { name: "Glitch Textures", desc: "Digital artifacts, bit-reduced noise, granular crackle. Fills the stereo field in drops. In Ableton: take any sound, run through Beat Repeat (dry/wet automated), Redux (bit depth 8-12), and Grain Delay. Resample the output and chop interesting moments.", color: C.texture },
                { name: "Risers/Impacts", desc: "Reversed cymbals, noise sweeps, sub booms on drop entries. Keep them organic-sounding, not EDM-bright. In Ableton: reverse a cymbal crash, add reverb with 100% wet, resample, reverse again for a riser with a reverb tail.", color: C.fx },
              ]},
            ].map((cat) => (
              <div key={cat.cat} style={{ marginBottom: 24 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 3, color: C.accent, fontWeight: 600 }}>{cat.cat}</span>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
                  {cat.items.map((item) => (
                    <div key={item.name} style={{ display: "flex", gap: 12, padding: "10px 14px", background: `${item.color}06`, borderLeft: `3px solid ${item.color}`, borderRadius: "0 6px 6px 0" }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: item.color, fontWeight: 600, width: 100, flexShrink: 0 }}>{item.name}</span>
                      <span style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>{item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Section>
        </div>)}

        {activeTab === "bassguide" && (<div>
          <Section title="BASS SOUND DESIGN RECIPES" subtitle="Step-by-step walkthroughs for recreating CTF-style bass sounds in Pigments and Ableton. Click each recipe to expand.">

            <SoundDesignGuide title="RECIPE 1: THE HOLLOW WUB (Pigments)" color={C.midBass} steps={[
              { title: "Engine 1: Wavetable", detail: "Open Pigments. Set Engine 1 to Wavetable. Browse to a soft, rounded wavetable (try 'Basic Shapes > Soft Square' or 'Analog > Warm Saw'). Set the Wavetable Position to about 30-40% so you're not on a pure waveform." },
              { title: "Filter: Bandpass", detail: "Set Filter 1 to Bandpass (BP). Cutoff around 400-700Hz. Resonance at 30-40%. This is what creates the 'hollow' quality by removing both highs and lows from the mid-bass layer." },
              { title: "Amp Envelope", detail: "Attack: 5-15ms (not instant, slightly soft). Decay: 800ms. Sustain: 60%. Release: 300ms. This gives the bass a rounded, breathing quality." },
              { title: "LFO 1 > Filter Cutoff", detail: "Assign LFO 1 to Filter Cutoff. Rate: 1/4 note (synced). Amount: 20-35%. Shape: Sine or Triangle. This creates the slow 'wub' movement." },
              { title: "LFO 2 > Pitch (subtle)", detail: "Assign LFO 2 to Pitch. Rate: very slow (0.5Hz or 2 bars). Amount: 5-8 cents only. This adds organic pitch drift that makes it feel alive." },
              { title: "Effects Chain", detail: "Inside Pigments FX: Add Chorus (rate slow, depth 20%). Add Reverb (short room, mix 15%, decay 0.5s). Add Distortion (Soft Clip, drive 15%). This adds body without harshness." },
              { title: "Layer with Sub", detail: "Create a second instance of Pigments or use Ableton Operator for a clean sine sub. Play the SAME notes. The hollow wub handles 200-800Hz, the sub handles below 100Hz." },
              { title: "Ableton Processing", detail: "On the hollow wub track: EQ Eight (high-pass at 150Hz to let sub breathe). Sidechain compressor from kick (4-6dB reduction, fast attack). Glue Compressor for consistency." },
            ]} />

            <SoundDesignGuide title="RECIPE 2: THE BUBBLY BASS (Pigments)" color="#818cf8" steps={[
              { title: "Engine 1: Wavetable", detail: "Wavetable engine. Choose a wavetable with some harmonic complexity (try 'Digital > Phase Mod' or 'Spectral > Formant'). Position at 20%." },
              { title: "Amp Envelope (KEY)", detail: "Attack: 0ms. Decay: 200-350ms. Sustain: 0%. Release: 100ms. This ultra-short envelope is what makes the 'bubble'. Each note is a quick percussive hit." },
              { title: "Pitch Envelope", detail: "This is critical. Assign an envelope to Pitch. Start 3-5 semitones HIGH. Decay to root in 50-100ms. This creates the downward pitch 'bloop' that defines the bubble quality." },
              { title: "Filter: Low-Pass", detail: "LP filter. Cutoff around 800Hz. Resonance 20%. Assign the same envelope to filter cutoff (positive amount). The filter opens briefly with each note, then closes." },
              { title: "Unison + Detune", detail: "Set unison to 2-3 voices. Detune 5-10 cents. This thickens the sound without making it harsh." },
              { title: "FX in Pigments", detail: "Short reverb (room, 10% mix). Slight saturation (tape mode). No delay on this sound, it should be tight and percussive." },
              { title: "Ableton: Sequence It", detail: "Write MIDI with short notes (1/16 or 1/8). Vary velocity between 80-127 for organic feel. Leave gaps in the pattern. This bass is rhythmic, not sustained." },
              { title: "Layer + Mix", detail: "Layer with your sub bass (separate track). Use Ableton's Utility to mono this below 200Hz. Sidechain from kick." },
            ]} />

            <SoundDesignGuide title="RECIPE 3: THE REESE BASS (Pigments)" color="#6d28d9" steps={[
              { title: "Engine 1: Virtual Analog", detail: "Two saw oscillators. Detune Osc 2 by +7 to +15 cents. This phase cancellation between the two saws creates the characteristic movement." },
              { title: "Filter: Low-Pass", detail: "LP filter (Multimode or Ladder). Cutoff at 500-800Hz. Resonance 10-15%. This keeps it dark and underwater-sounding." },
              { title: "LFO > Osc 2 Pitch", detail: "Very slow LFO (0.1-0.3 Hz, free-running). Tiny amount on Osc 2 pitch (2-5 cents). This makes the phasing constantly evolve rather than cycle predictably." },
              { title: "LFO > Filter Cutoff", detail: "Second LFO, slow (synced to 2 bars). Moderate amount on filter cutoff. Creates a breathing quality as the filter opens and closes over time." },
              { title: "Distortion Module", detail: "In Pigments FX: Distortion set to Soft Clip or Wavefold. Drive at 20-30%. This adds harmonics that help the reese cut through on smaller speakers." },
              { title: "Chorus + Reverb", detail: "Chorus: slow rate, 15-25% depth. Reverb: Hall, 20% mix, 1.5s decay. These create the sense of underwater space that defines the reese." },
              { title: "Ableton: Automate", detail: "In your arrangement, automate the filter cutoff on the Pigments track over 4-8 bars. Open it gradually during builds, close it during ambient sections. Also automate the detune amount for textural variation." },
            ]} />

            <SoundDesignGuide title="RECIPE 4: THE HEAVY GROWL (Pigments + Ableton Resampling)" color="#dc2626" steps={[
              { title: "Start in Pigments: Wavetable", detail: "Engine 1: Wavetable with an aggressive table ('Digital > Harsh' or 'Spectral > Metallic'). Engine 2: Virtual Analog, square wave one octave up. Use CrossMod (FM) between the engines for metallic harmonics." },
              { title: "Wavefolding", detail: "In Pigments' oscillator section, engage Wavefolding. Amount at 30-50%. This creates the complex harmonics that give growl bass its character." },
              { title: "Filter + LFO", detail: "Bandpass filter. Cutoff 300-600Hz. Resonance 40-50% (higher than other basses). LFO on cutoff: 1/8 note, sine wave, 40% amount. This is the rhythmic 'growl' movement." },
              { title: "Record a Long Take", detail: "In Ableton, arm a MIDI track with Pigments. Record 8-16 bars of sustained bass notes while MANUALLY tweaking: filter cutoff, wavetable position, wavefolding amount, LFO rate. Move knobs in real-time." },
              { title: "Resample to Audio", detail: "Create a new audio track, set input to 'Resampling'. Record the output of your Pigments performance to audio. Now you have a long audio clip of evolving bass." },
              { title: "Chop + Sequence", detail: "This is where the magic happens. Drag the resampled audio into Ableton's Simpler or Sampler. Set it to 'Slice' mode. Now you can trigger different moments of your recorded performance via MIDI. Find the gnarliest 1-2 bar sections and sequence them." },
              { title: "Stack Processing", detail: "On the chopped bass track: OTT (multiband compression, 30-40% dry/wet). Saturator (soft clip). EQ Eight (cut below 80Hz, let sub handle lows). Cabinet simulator for warmth." },
              { title: "Final: Layer with Sub", detail: "Separate sub bass track playing root notes underneath. The growl handles 150-2000Hz, the sub handles below 100Hz. Sidechain both from the kick." },
            ]} />

            <SoundDesignGuide title="RECIPE 5: THE GRANULAR VOCAL PAD (Pigments)" color={C.vocal} steps={[
              { title: "Find a Vocal Sample", detail: "Use Splice or record yourself. A single sustained 'ahh' or 'ooh' works best. Even a spoken word phrase works. It doesn't need to be musical." },
              { title: "Engine 1: Granular", detail: "In Pigments, set Engine 1 to Sample > Granular mode. Load your vocal sample." },
              { title: "Grain Settings", detail: "Grain Size: 30-80ms. Density: 60-80%. Position: automate this with an LFO. Shape: Gaussian. These settings break the vocal into a shimmering cloud of tiny fragments." },
              { title: "Position LFO", detail: "Assign an LFO to Grain Position. Very slow (0.05Hz or 8+ bars). Full amount. This slowly scans through different parts of your vocal sample, creating evolving texture." },
              { title: "Pitch + Octave", detail: "Detune Engine 1 up or down an octave for ethereal quality. You can also set Unison to 3-4 voices with 10-20 cents detune for a wider, more diffuse sound." },
              { title: "Engine 2: Virtual Analog Pad", detail: "Add a warm pad on Engine 2 (saw + triangle, low-pass filtered). This anchors the granular texture with harmonic stability. Mix Engine 2 lower than Engine 1." },
              { title: "FX Chain", detail: "Reverb (Cathedral, 60% mix, 4s+ decay). Delay (ping-pong, 1/4 note, 20% mix). Chorus (slow, subtle). This vocal pad should feel like it exists in a vast space." },
              { title: "Usage", detail: "Play long sustained chords. Automate the grain position and size for movement. Use during breaks and ambient sections. Can also use during drops (filtered down) for subliminal texture." },
            ]} />

            <SoundDesignGuide title="RECIPE 6: THE NATURE-PROCESSED TEXTURE (Ableton)" color={C.field} steps={[
              { title: "Source Material", detail: "Record or download a field recording: running water, rain, birdsong, wind through trees. Length: 30 seconds to 2 minutes." },
              { title: "Drop into Ableton", detail: "Place the field recording on an audio track. Warp it (Complex Pro mode for best quality). Set it looping." },
              { title: "Granulator II", detail: "Drag the audio clip onto a MIDI track to create a Simpler. OR better: use Granulator II (Max for Live device). Load the field recording. Set grain size small (20-60ms). Spray: 50-80ms. Play chords on your MIDI controller. The field recording becomes a shimmering, pitched texture." },
              { title: "Alternative: Paulstretch", detail: "For pure ambient texture: use Paulstretch (free plugin or Ableton's 'Warp' with extreme time-stretch). Stretch a 5-second clip to 60 seconds. The result is a massive, frozen pad made from nature sounds." },
              { title: "Processing Chain", detail: "Auto Filter (bandpass, automate cutoff slowly). Reverb (large hall, 50-70% wet). Chorus (subtle). Utility (mono below 200Hz). This processed nature texture sits behind everything in the mix." },
              { title: "Layering", detail: "Use 2-3 different field recordings processed differently, panned across the stereo field. One could be high-passed (birds/leaves), one low-passed (rumble/water), one bandpassed (mid-range ambiance)." },
            ]} />

          </Section>
        </div>)}

        {activeTab === "fx" && (<div>
          <Section title="FX PLACEMENT MAP" subtitle="Where specific effects and transitions appear in the arrangement.">
            <div style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 8, padding: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "120px 1fr 1fr", gap: 12, marginBottom: 12, paddingBottom: 8, borderBottom: `1px solid ${C.cardBorder}` }}>
                {["FX TYPE", "PLACEMENT", "PURPOSE"].map(h => <span key={h} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: C.textMuted, letterSpacing: 2 }}>{h}</span>)}
              </div>
              {[
                { fx: "Reversed Pad", where: "2-4 bars before DROP", purpose: "Creates the swell that leads into heavy sections. Reverse a pad chord, add reverb." },
                { fx: "Sub Boom", where: "Bar 1, Beat 1 of DROP", purpose: "Low sine hit (C1 or F1) with fast decay. Punctuates the drop entry. Sidechain everything else." },
                { fx: "Vocal Stutter", where: "Last 2 bars of BUILD", purpose: "A chopped vocal fragment repeating, getting faster (1/4 > 1/8 > 1/16). Creates urgency." },
                { fx: "The Breath", where: "1-2 bars before DROP", purpose: "Near-silence. Just a reverb tail or single texture. Makes the drop hit 10x harder." },
                { fx: "Glitch Fills", where: "Between snare hits in DROP", purpose: "Beat Repeat artifacts, granular crackle, bitcrushed noise. Fills gaps in the half-time groove." },
                { fx: "Delay Throw", where: "Last note of any section", purpose: "Send the final melodic note to a long delay (1/4 or dotted 8th, high feedback). Creates a trail into the next section." },
                { fx: "Field Recording", where: "INTRO + OUTRO + under BREAK", purpose: "Nature sounds that ground the listener. Bring up volume in sparse sections, duck under drops." },
                { fx: "Filter Sweep", where: "Throughout BUILD sections", purpose: "Low-pass filter on pads/bass slowly opening over 4-8 bars. The gradual reveal." },
                { fx: "Tape Stop", where: "End of DROP before BREAK", purpose: "Pitch everything down rapidly (use Ableton's Pitch effect or Gross Beat). Simulates a tape machine stopping." },
                { fx: "Stutter Gate", where: "Last bar of BUILD", purpose: "Volume gate on the master or bus, creating rhythmic cuts. 1/16 or 1/32 rate. Builds tension." },
              ].map((p, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "120px 1fr 1fr", gap: 12, padding: "8px 0", background: i % 2 === 0 ? `${C.cardBorder}22` : "transparent", borderRadius: 4, paddingLeft: 8, paddingRight: 8 }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.fx, fontWeight: 600 }}>{p.fx}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.text }}>{p.where}</span>
                  <span style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, color: C.textMuted }}>{p.purpose}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="MIX PROCESSING CHAINS" subtitle="Per-element signal chains in Ableton. These create the characteristic CTF mix: deep, wide, organic, heavy.">
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                { el: "Kick", chain: "Transient Shaper (more sustain) > EQ Eight (boost 50-60Hz, cut 300Hz) > Compressor (fast attack, 3:1) > Saturator (soft clip, subtle) > This is your sidechain source", color: C.kick },
                { el: "Snare", chain: "EQ Eight (boost 200Hz body, 4kHz snap) > Compressor (medium attack for transient) > Reverb Send (plate, 1.2s, 30% send) > Parallel OTT (30% blend)", color: C.snare },
                { el: "Hats", chain: "EQ Eight (HP at 400Hz, shelf boost 8kHz+) > Compressor (gentle, for consistency) > Utility (slight pan variations per hat) > Reverb Send (small room, subtle)", color: C.hats },
                { el: "Sub Bass", chain: "EQ Eight (LP at 120Hz, HP at 25Hz) > Utility (MONO) > Compressor (slow attack for transient, 4:1) > Sidechain from kick (6-10dB reduction, fast attack) > Saturator (subtle, for harmonics on small speakers)", color: C.sub },
                { el: "Mid Bass", chain: "EQ Eight (HP at 150Hz, notch out any harsh resonances) > OTT (30-40% dry/wet) > Saturator or Overdrive > Sidechain from kick (4-6dB) > Send to reverb (short room)", color: C.midBass },
                { el: "Pads", chain: "EQ Eight (HP at 200Hz, gentle scoop at 500Hz) > Chorus (Ableton Chorus, subtle) > Reverb (Cathedral or Large Hall, 50%+ wet) > Sidechain from kick (subtle pump, 2-4dB) > Utility (widen)", color: C.pad },
                { el: "Plucks", chain: "EQ Eight (HP at 150Hz) > Delay (dotted 8th, 25-35% wet, HP filter on delay return) > Reverb Send (plate, 30%) > Compressor (gentle, for consistency)", color: C.lead },
                { el: "Vocals", chain: "EQ Eight (HP at 300Hz, boost presence 2-4kHz) > Reverb (long hall, 60%+ wet) > Delay (1/4 note, 20%) > Auto Filter (HP, automate for movement) > Utility (wide)", color: C.vocal },
                { el: "Field Recs", chain: "EQ Eight (HP at 80-200Hz depending on content) > Auto Filter (automate to reveal/hide) > Reverb (match the pad reverb for cohesion) > Volume automate throughout", color: C.field },
                { el: "Master", chain: "EQ Eight (gentle cuts where needed) > Glue Compressor (2-3dB GR, slow attack for transients) > Soft Clipper or Limiter > LUFS target: -10 to -8 for dynamic range", color: C.accent },
              ].map((c, i) => (
                <div key={i} style={{ display: "flex", gap: 12, padding: "8px 12px", borderLeft: `3px solid ${c.color}`, background: `${c.color}06`, borderRadius: "0 6px 6px 0" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: c.color, fontWeight: 600, width: 70, flexShrink: 0 }}>{c.el}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.textMuted, lineHeight: 1.6 }}>{c.chain}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="AUTOMATION TARGETS" subtitle="The parameters you should be automating throughout the track.">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { param: "Bass Filter Cutoff", motion: "CLOSED in intros/outros. Gradually OPEN through builds. FULLY OPEN in drops. Snap CLOSED at break entry.", imp: "CRITICAL" },
                { param: "Pad Volume/Filter", motion: "Present in all sections. Louder in breaks, quieter in drops (ducked). Filter opens in builds, narrows in drops to make room for bass.", imp: "CRITICAL" },
                { param: "Hi-Hat Pattern", motion: "Simple in grooves (8th notes). Complex in drops (16ths with ghost notes). Removed in breaks. This is not just volume, change the PATTERN itself.", imp: "CRITICAL" },
                { param: "Field Recording Vol", motion: "Loud in intro/outro. Subtle but present in grooves. Nearly silent in drops (just barely there). Returns in breaks.", imp: "HIGH" },
                { param: "Reverb Send Levels", motion: "Higher sends in breaks and ambient sections. Lower in drops for clarity. Create 'wet' and 'dry' contrast between sections.", imp: "HIGH" },
                { param: "Bass Timbre (patch)", motion: "Switch between different bass sounds every 2-4 bars in drops. Use separate tracks or Ableton's Instrument Rack with chain selector automated.", imp: "HIGH" },
                { param: "Stereo Width", motion: "Narrow in intros. Wide in drops and peaks. Mono sub always. Automate Utility width on the bus.", imp: "MEDIUM" },
                { param: "Delay Feedback", motion: "Increase during transitions. Decrease at drop entry for clarity. Occasional 100% feedback moments before breaks for wash-out effect.", imp: "MEDIUM" },
              ].map((a, i) => (
                <div key={i} style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 6, padding: "10px 14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.text, fontWeight: 600 }}>{a.param}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: a.imp === "CRITICAL" ? C.drop : a.imp === "HIGH" ? C.build : C.textMuted }}>{a.imp}</span>
                  </div>
                  <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, color: C.textMuted, marginTop: 6, lineHeight: 1.6 }}>{a.motion}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>)}

        {activeTab === "catalog" && (<div>
          <Section title="CATALOG REFERENCE" subtitle="Analyzed tracks with BPM, key, mode, duration, and album. Use as reference when picking your own tempo and key.">
            <div style={{ background: C.card, border: `1px solid ${C.cardBorder}`, borderRadius: 8, padding: 20, overflowX: "auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 50px 50px 40px 50px 1fr", gap: 8, paddingBottom: 8, marginBottom: 8, borderBottom: `1px solid ${C.cardBorder}`, minWidth: 550 }}>
                {["TRACK", "BPM", "KEY", "MODE", "DUR", "ALBUM"].map(h => <span key={h} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: C.textMuted, letterSpacing: 2 }}>{h}</span>)}
              </div>
              {trackData.sort((a,b) => a.bpm - b.bpm).map((t, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 50px 50px 40px 50px 1fr", gap: 8, padding: "5px 0", borderBottom: `1px solid ${C.cardBorder}22`, minWidth: 550 }}>
                  <span style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, color: C.text }}>{t.name}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: t.bpm <= 95 ? C.accent : t.bpm <= 125 ? C.build : C.drop }}>{t.bpm}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.text }}>{t.key}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: t.mode === "min" ? C.break_ : C.arp }}>{t.mode}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.textMuted }}>{t.dur}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.textMuted }}>{t.album}</span>
                </div>
              ))}
            </div>
          </Section>
        </div>)}

      </div>
    </div>
  );
}
