import { useState } from "react";

const COLORS = {
  bg: "#0a0a0f",
  card: "#12121a",
  cardBorder: "#1e1e2e",
  text: "#e0e0e8",
  textMuted: "#8888a0",
  accent: "#6366f1",
  // Arrangement section colors
  intro: "#2563eb",
  groove1: "#7c3aed",
  build: "#f59e0b",
  break_: "#06b6d4",
  drop: "#ef4444",
  peak: "#ec4899",
  groove2: "#8b5cf6",
  outro: "#475569",
  // Element colors
  kick: "#ef4444",
  hats: "#f59e0b",
  clap: "#f97316",
  perc: "#a855f7",
  bass: "#3b82f6",
  pad: "#06b6d4",
  arp: "#10b981",
  lead: "#ec4899",
  vocal: "#f43f5e",
  fx: "#eab308",
  riser: "#fbbf24",
};

const sectionLabels = {
  intro: "INTRO",
  groove1: "GROOVE A",
  build: "BUILD",
  break_: "BREAK",
  drop: "DROP",
  peak: "PEAK",
  groove2: "GROOVE B",
  outro: "OUTRO",
};

// Township Rebellion catalog data
const trackData = [
  { name: "Aphrodite", bpm: 120, key: "C", mode: "minor", dur: "8:35", year: 2016 },
  { name: "Kristalle", bpm: 120, key: "F", mode: "major", dur: "7:20", year: 2016 },
  { name: "Expression", bpm: 121, key: "F", mode: "minor", dur: "7:42", year: 2016 },
  { name: "Pelikan", bpm: 122, key: "E", mode: "minor", dur: "7:15", year: 2016 },
  { name: "Baud", bpm: 122, key: "Bb", mode: "minor", dur: "8:26", year: 2017 },
  { name: "After Berlin", bpm: 122, key: "Db", mode: "major", dur: "6:53", year: 2018 },
  { name: "Magna Terram", bpm: 122, key: "A", mode: "minor", dur: "7:40", year: 2019 },
  { name: "Plastic World", bpm: 122, key: "F", mode: "major", dur: "7:53", year: 2020 },
  { name: "Bohemia", bpm: 122, key: "G", mode: "major", dur: "7:10", year: 2023 },
  { name: "1625", bpm: 123, key: "F", mode: "major", dur: "6:21", year: 2021 },
  { name: "About a Tribe", bpm: 123, key: "D", mode: "major", dur: "7:36", year: 2021 },
  { name: "Monocloque", bpm: 123, key: "C", mode: "major", dur: "8:10", year: 2019 },
  { name: "Momentary Victory", bpm: 123, key: "Db", mode: "major", dur: "8:02", year: 2021 },
  { name: "Def. of Mimosa", bpm: 123, key: "Bb", mode: "minor", dur: "7:34", year: 2020 },
  { name: "Mosaik", bpm: 123, key: "D#", mode: "minor", dur: "7:45", year: 2020 },
  { name: "Monument", bpm: 123, key: "C", mode: "minor", dur: "7:30", year: 2024 },
  { name: "Luminous", bpm: 123, key: "Eb", mode: "major", dur: "6:32", year: 2023 },
  { name: "Chaos", bpm: 124, key: "E", mode: "major", dur: "7:20", year: 2021 },
  { name: "Fantasia", bpm: 124, key: "D", mode: "major", dur: "7:15", year: 2023 },
  { name: "Bipolar", bpm: 120, key: "F", mode: "minor", dur: "7:00", year: 2024 },
  { name: "Hypnotized", bpm: 126, key: "F", mode: "major", dur: "6:45", year: 2024 },
  { name: "Royksopp Rmx", bpm: 121, key: "A", mode: "major", dur: "7:10", year: 2022 },
  { name: "Expand Now", bpm: 128, key: "F", mode: "minor", dur: "6:30", year: 2023 },
  { name: "Adriana Said", bpm: 128, key: "F", mode: "major", dur: "3:58", year: 2023 },
  { name: "Your Reality", bpm: 130, key: "Gb", mode: "major", dur: "6:40", year: 2024 },
  { name: "Placebo", bpm: 132, key: "B", mode: "major", dur: "5:42", year: 2023 },
];

// Arrangement Framework A: The Slow Burn (their signature ~7:30 track)
const frameworkA = {
  name: "The Slow Burn",
  desc: "Their signature long-form hypnotic journey. Gradual element layering, single main break, emotional peak.",
  bpm: "120-123",
  totalBars: 240,
  sections: [
    { type: "intro", bars: 32, label: "INTRO", notes: "Kick + filtered pad or texture. Hats enter at bar 16. Establishes mood." },
    { type: "groove1", bars: 32, label: "GROOVE A", notes: "Full drums in. Bass enters. Subtle arp or melodic fragment hints at theme." },
    { type: "build", bars: 16, label: "BUILD A", notes: "Riser begins. Filter sweep on pad opens. Arp gains presence. Snare roll last 4 bars." },
    { type: "drop", bars: 32, label: "DROP A", notes: "Full arp/lead revealed. Bass at full power. All percussion. Main melodic idea." },
    { type: "groove2", bars: 16, label: "GROOVE B", notes: "Slight element reduction. Maybe remove lead, keep arp. Breathing room." },
    { type: "break_", bars: 16, label: "BREAK", notes: "Kick out. Pad/vocal fragment exposed. Atmospheric FX. Emotional center of track." },
    { type: "build", bars: 16, label: "BUILD B", notes: "Noise riser + snare build. Elements reintroduce. Filter sweep upward. Horn/stab teaser." },
    { type: "peak", bars: 32, label: "PEAK DROP", notes: "Maximum energy. All elements firing. New melodic variation or vocal chop. Horn stabs." },
    { type: "groove1", bars: 16, label: "GROOVE C", notes: "Settle back. Remove lead/vocal. Groove rides out." },
    { type: "outro", bars: 32, label: "OUTRO", notes: "Elements strip every 8 bars. End on kick + pad tail. DJ-friendly exit." },
  ],
  elements: [
    { name: "Kick", color: COLORS.kick, pattern: [1,1,1,1,0,1,1,1,1,0] },
    { name: "Hats/Rides", color: COLORS.hats, pattern: [0,1,1,1,1,1,1,1,1,0] },
    { name: "Clap/Snare", color: COLORS.clap, pattern: [0,1,1,1,1,1,1,1,1,0] },
    { name: "Perc Loop", color: COLORS.perc, pattern: [0,0,1,1,1,0,0,1,1,0] },
    { name: "Sub Bass", color: COLORS.bass, pattern: [0,1,1,1,1,0,0,1,1,0] },
    { name: "Pad/Atmos", color: COLORS.pad, pattern: [1,1,1,1,1,1,1,1,1,1] },
    { name: "Arp", color: COLORS.arp, pattern: [0,0,0,1,1,0,0,1,1,0] },
    { name: "Lead/Melody", color: COLORS.lead, pattern: [0,0,0,1,0,0,0,1,0,0] },
    { name: "Vocal/Chop", color: COLORS.vocal, pattern: [0,0,0,0,0,1,0,1,0,0] },
    { name: "FX/Risers", color: COLORS.fx, pattern: [0,0,1,0,0,0,1,0,0,0] },
  ]
};

// Framework B: The Peak Time Pusher (their harder 126-130 BPM tracks)
const frameworkB = {
  name: "The Peak Time Pusher",
  desc: "Higher energy Truesoul/HILOMATIK-style tracks. Shorter, more driving, double drop structure.",
  bpm: "126-130",
  totalBars: 192,
  sections: [
    { type: "intro", bars: 16, label: "INTRO", notes: "Driving kick from bar 1. Dark textural noise. Percussive from the start." },
    { type: "groove1", bars: 32, label: "GROOVE A", notes: "Full drums. Aggressive bass pattern. Dark arp or stab. Building tension." },
    { type: "build", bars: 8, label: "BUILD A", notes: "Short, intense. Snare roll + riser. Elements strip except bass + riser." },
    { type: "drop", bars: 32, label: "DROP A", notes: "Heavy kick + bass locked. Main synth riff. Distorted horn or lead. Max drive." },
    { type: "break_", bars: 8, label: "BREAK", notes: "Quick break. Just pad or vocal moment. Catch breath." },
    { type: "build", bars: 8, label: "BUILD B", notes: "Riser + snare. Quick relaunch." },
    { type: "peak", bars: 32, label: "DROP B / PEAK", notes: "Second drop with variation. New percussion layer or modulated bass. Climax." },
    { type: "groove2", bars: 24, label: "GROOVE OUT", notes: "Energy settles. Elements strip. Groove rides." },
    { type: "outro", bars: 32, label: "OUTRO", notes: "Long outro for DJ mixing. Kick + minimal percussion." },
  ],
  elements: [
    { name: "Kick", color: COLORS.kick, pattern: [1,1,1,1,1,1,1,1,1] },
    { name: "Hats/Rides", color: COLORS.hats, pattern: [0,1,1,1,1,1,1,1,0] },
    { name: "Clap/Snare", color: COLORS.clap, pattern: [0,1,1,1,0,1,1,1,0] },
    { name: "Perc Loop", color: COLORS.perc, pattern: [0,1,1,1,0,0,1,1,0] },
    { name: "Sub Bass", color: COLORS.bass, pattern: [0,1,1,1,0,1,1,1,0] },
    { name: "Dark Pad", color: COLORS.pad, pattern: [1,1,0,1,1,0,1,0,0] },
    { name: "Stab/Arp", color: COLORS.arp, pattern: [0,0,1,1,0,1,1,0,0] },
    { name: "Lead/Horn", color: COLORS.lead, pattern: [0,0,0,1,0,0,1,0,0] },
    { name: "FX/Risers", color: COLORS.fx, pattern: [0,0,1,0,0,1,0,0,0] },
  ]
};

// Framework C: The Emotional Arc (their most melodic/cinematic tracks)
const frameworkC = {
  name: "The Emotional Arc",
  desc: "Deepest melodic expression. Extended breaks with exposed harmony, narrative vocal fragments, cinematic pads.",
  bpm: "120-122",
  totalBars: 256,
  sections: [
    { type: "intro", bars: 32, label: "INTRO", notes: "Atmospheric pad or field recording. No kick for 8-16 bars. Mood-setting." },
    { type: "groove1", bars: 32, label: "GROOVE A", notes: "Kick enters softly. Rolling hats. Deep bass. Arp fragment starts weaving." },
    { type: "build", bars: 8, label: "BUILD A", notes: "Subtle riser. Filter opens on pad. Melodic element teased." },
    { type: "drop", bars: 32, label: "DROP A", notes: "Melodic theme fully revealed. Layered arp + pad. Emotional but driving." },
    { type: "break_", bars: 32, label: "MAIN BREAK", notes: "Extended. Kick out. Pad + vocal exposed. This is the emotional heart. Reverb tails. Space." },
    { type: "build", bars: 16, label: "BUILD B", notes: "Long riser. Elements slowly reintroduce. Snare build. Anticipation maximum." },
    { type: "peak", bars: 32, label: "PEAK", notes: "Everything fires. New counter-melody or vocal chop layer. Arp variation. Horn stab accent." },
    { type: "groove2", bars: 32, label: "GROOVE B", notes: "Melody stripped. Groove settles. Counter-melody lingers." },
    { type: "break_", bars: 8, label: "MINI BREAK", notes: "Brief kick dropout. Pad swell." },
    { type: "groove1", bars: 16, label: "FINAL GROOVE", notes: "Kick returns. Riding out with core elements." },
    { type: "outro", bars: 16, label: "OUTRO", notes: "Rapid strip-down. End on pad decay." },
  ],
  elements: [
    { name: "Kick", color: COLORS.kick, pattern: [0,1,1,1,1,0,1,1,1,1,0] },
    { name: "Hats/Rides", color: COLORS.hats, pattern: [0,1,1,1,0,0,1,1,0,1,0] },
    { name: "Clap/Snare", color: COLORS.clap, pattern: [0,1,1,1,0,0,1,1,0,1,0] },
    { name: "Perc", color: COLORS.perc, pattern: [0,0,1,1,0,0,1,1,0,0,0] },
    { name: "Sub Bass", color: COLORS.bass, pattern: [0,1,1,1,0,0,1,1,0,1,0] },
    { name: "Pad Layers", color: COLORS.pad, pattern: [1,1,1,1,1,1,1,1,1,1,1] },
    { name: "Arp", color: COLORS.arp, pattern: [0,0,0,1,0,0,1,1,0,0,0] },
    { name: "Lead/Melody", color: COLORS.lead, pattern: [0,0,0,1,1,0,1,0,0,0,0] },
    { name: "Vocal Frag", color: COLORS.vocal, pattern: [0,0,0,0,1,0,1,0,1,0,0] },
    { name: "FX/Risers", color: COLORS.fx, pattern: [0,0,1,0,0,1,0,0,1,0,0] },
  ]
};

const frameworks = [frameworkA, frameworkB, frameworkC];

function Section({ children, title, subtitle }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <h2 style={{ 
        fontFamily: "'JetBrains Mono', monospace", 
        fontSize: 14, 
        letterSpacing: 4, 
        textTransform: "uppercase",
        color: COLORS.accent,
        marginBottom: 4,
        fontWeight: 600,
      }}>{title}</h2>
      {subtitle && <p style={{ color: COLORS.textMuted, fontSize: 13, marginBottom: 20, lineHeight: 1.5, fontFamily: "'IBM Plex Sans', sans-serif" }}>{subtitle}</p>}
      {children}
    </div>
  );
}

function ArrangementMap({ framework }) {
  const totalBars = framework.sections.reduce((sum, s) => sum + s.bars, 0);
  const [hoveredSection, setHoveredSection] = useState(null);
  const [hoveredElement, setHoveredElement] = useState(null);

  return (
    <div style={{ 
      background: COLORS.card, 
      border: `1px solid ${COLORS.cardBorder}`, 
      borderRadius: 8, 
      padding: 20, 
      marginBottom: 24,
      overflowX: "auto",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <div>
          <h3 style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 18, fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>
            {framework.name}
          </h3>
          <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: COLORS.textMuted, maxWidth: 600, lineHeight: 1.5 }}>{framework.desc}</p>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: COLORS.accent, background: `${COLORS.accent}15`, padding: "4px 10px", borderRadius: 4 }}>
            {framework.bpm} BPM
          </span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: COLORS.textMuted, background: `${COLORS.cardBorder}`, padding: "4px 10px", borderRadius: 4 }}>
            {totalBars} BARS TOTAL
          </span>
        </div>
      </div>

      {/* Section bar */}
      <div style={{ display: "flex", width: "100%", minWidth: 600, height: 44, borderRadius: 6, overflow: "hidden", marginBottom: 4 }}>
        {framework.sections.map((s, i) => {
          const pct = (s.bars / totalBars) * 100;
          const color = COLORS[s.type] || COLORS.accent;
          const isHovered = hoveredSection === i;
          return (
            <div
              key={i}
              onMouseEnter={() => setHoveredSection(i)}
              onMouseLeave={() => setHoveredSection(null)}
              style={{
                width: `${pct}%`,
                minWidth: 1,
                background: isHovered ? color : `${color}bb`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.15s",
                borderRight: i < framework.sections.length - 1 ? `1px solid ${COLORS.bg}` : "none",
                transform: isHovered ? "scaleY(1.1)" : "scaleY(1)",
              }}
            >
              {pct > 5 && (
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#fff", fontWeight: 600, letterSpacing: 0.5, whiteSpace: "nowrap" }}>
                  {s.label}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Bar numbers */}
      <div style={{ display: "flex", width: "100%", minWidth: 600, marginBottom: 16 }}>
        {framework.sections.map((s, i) => {
          const pct = (s.bars / totalBars) * 100;
          return (
            <div key={i} style={{ width: `${pct}%`, textAlign: "center" }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: COLORS.textMuted }}>
                {s.bars}b
              </span>
            </div>
          );
        })}
      </div>

      {/* Section detail tooltip */}
      {hoveredSection !== null && (
        <div style={{
          background: `${COLORS.bg}ee`,
          border: `1px solid ${COLORS[framework.sections[hoveredSection].type] || COLORS.accent}50`,
          borderRadius: 6,
          padding: "10px 14px",
          marginBottom: 16,
          animation: "fadeIn 0.15s ease",
        }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: COLORS[framework.sections[hoveredSection].type] || COLORS.accent, fontWeight: 600 }}>
            {framework.sections[hoveredSection].label} / {framework.sections[hoveredSection].bars} bars
          </span>
          <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: COLORS.text, marginTop: 4, lineHeight: 1.5 }}>
            {framework.sections[hoveredSection].notes}
          </p>
        </div>
      )}

      {/* Element grid */}
      <div style={{ marginTop: 8 }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: COLORS.textMuted, letterSpacing: 2, textTransform: "uppercase" }}>ELEMENT PRESENCE MAP</span>
        <div style={{ marginTop: 8 }}>
          {framework.elements.map((el, ei) => (
            <div
              key={ei}
              onMouseEnter={() => setHoveredElement(ei)}
              onMouseLeave={() => setHoveredElement(null)}
              style={{ 
                display: "flex", 
                alignItems: "center", 
                marginBottom: 2,
                opacity: hoveredElement !== null && hoveredElement !== ei ? 0.3 : 1,
                transition: "opacity 0.15s",
              }}
            >
              <span style={{ 
                fontFamily: "'JetBrains Mono', monospace", 
                fontSize: 10, 
                color: el.color, 
                width: 90, 
                flexShrink: 0,
                textAlign: "right",
                paddingRight: 10,
              }}>
                {el.name}
              </span>
              <div style={{ display: "flex", flex: 1, minWidth: 500, height: 16, borderRadius: 3, overflow: "hidden" }}>
                {el.pattern.map((active, si) => {
                  const pct = (framework.sections[si]?.bars || 0) / totalBars * 100;
                  return (
                    <div
                      key={si}
                      style={{
                        width: `${pct}%`,
                        minWidth: 1,
                        background: active ? `${el.color}88` : `${COLORS.cardBorder}44`,
                        borderRight: si < el.pattern.length - 1 ? `1px solid ${COLORS.bg}` : "none",
                        transition: "all 0.15s",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BPMChart() {
  const bpmBuckets = {};
  trackData.forEach(t => {
    const bucket = t.bpm;
    bpmBuckets[bucket] = (bpmBuckets[bucket] || 0) + 1;
  });
  const sortedBPMs = Object.keys(bpmBuckets).map(Number).sort((a,b) => a - b);
  const maxCount = Math.max(...Object.values(bpmBuckets));

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 120, paddingTop: 20 }}>
      {sortedBPMs.map(bpm => {
        const count = bpmBuckets[bpm];
        const height = (count / maxCount) * 100;
        const isSweet = bpm >= 120 && bpm <= 124;
        return (
          <div key={bpm} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: COLORS.textMuted, marginBottom: 4 }}>{count}</span>
            <div style={{
              width: "100%",
              maxWidth: 40,
              height: `${height}%`,
              minHeight: 4,
              background: isSweet ? COLORS.accent : `${COLORS.accent}50`,
              borderRadius: "3px 3px 0 0",
              transition: "all 0.2s",
            }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: isSweet ? COLORS.text : COLORS.textMuted, marginTop: 4 }}>{bpm}</span>
          </div>
        );
      })}
    </div>
  );
}

function KeyChart() {
  const keyCount = {};
  trackData.forEach(t => {
    const label = `${t.key} ${t.mode}`;
    keyCount[label] = (keyCount[label] || 0) + 1;
  });
  const sorted = Object.entries(keyCount).sort((a,b) => b[1] - a[1]);
  const maxCount = sorted[0]?.[1] || 1;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {sorted.map(([key, count]) => {
        const isMinor = key.includes("minor");
        return (
          <div key={key} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: COLORS.textMuted, width: 80, textAlign: "right", flexShrink: 0 }}>{key}</span>
            <div style={{
              height: 14,
              width: `${(count / maxCount) * 100}%`,
              maxWidth: 300,
              minWidth: 8,
              background: isMinor ? `${COLORS.break_}99` : `${COLORS.arp}77`,
              borderRadius: 3,
            }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: COLORS.text }}>{count}</span>
          </div>
        );
      })}
    </div>
  );
}

function SoundPalette() {
  const sounds = [
    {
      category: "DRUMS",
      items: [
        { name: "Kick", desc: "Deep, round, slightly saturated 4/4 kick. Not clicky or hard techno style. Warm low-end thump with moderate transient. Think processed 909 with body, not attack.", color: COLORS.kick },
        { name: "Hi-Hats", desc: "Delicate closed hats running 16th notes or swung 8ths. Often a ride cymbal with shimmer and long release. Dark, not bright or splashy.", color: COLORS.hats },
        { name: "Clap/Snare", desc: "Layered clap on beats 2 and 4. Roomy, with a short reverb tail. Not punchy or aggressive. Sometimes a rim shot on offbeats for swing.", color: COLORS.clap },
        { name: "Percussion", desc: "Organic shakers, bongos, congas processed through reverb. Tribal undertones. Often a shuffled percussion loop with slight swing.", color: COLORS.perc },
      ]
    },
    {
      category: "BASS",
      items: [
        { name: "Sub Bass", desc: "Rolling 16th note sub bass pattern is their signature. Monophonic, sine-based with light saturation. Follows root note, occasionally walks to the 5th. Sidechain-pumped against the kick.", color: COLORS.bass },
        { name: "Mid Bass", desc: "Occasionally a second bass layer, filtered saw or square, occupying 150-400Hz to give the bass more presence on smaller speakers. Subtle, never dominant.", color: "#5b7fff" },
      ]
    },
    {
      category: "MELODIC",
      items: [
        { name: "Arpeggios", desc: "16th note arpeggiated synth. Often plucky, with short decay and heavy delay (dotted 8th or ping-pong). This IS their sound. Filtered, automated cutoff. Sometimes dual arps in counterpoint.", color: COLORS.arp },
        { name: "Pads", desc: "Lush, wide stereo pads. Long attack, long release. Heavy reverb. Layered: one warm analog pad + one granular/textural pad. Slow chord changes (every 2-4 bars). Haunting, shadowy quality.", color: COLORS.pad },
        { name: "Lead/Melody", desc: "Sparse, often minor scale fragments. Pluck-style synth or processed piano tone. Never busy or showy. Appears in drops and peaks only. Simple motifs, 4-8 notes max.", color: COLORS.lead },
        { name: "Horn Stab", desc: "Signature: a brassy, reese-like synth hit that sounds like a distorted horn. Used as a punctuation mark on downbeats during peaks. Detuned saw layers through distortion + bandpass filter.", color: "#ff8844" },
      ]
    },
    {
      category: "TEXTURE / FX",
      items: [
        { name: "Vocal Fragments", desc: "Processed, chopped vocals. Not full phrases. Ethereal, reverb-drenched single words or syllables. Gender-ambiguous, often pitched. Used sparingly in breaks and peaks.", color: COLORS.vocal },
        { name: "Risers", desc: "White noise sweeps with resonant filter. Also reverse cymbal crashes. 4-8 bar risers before drops. Subtle, not EDM-aggressive.", color: COLORS.riser },
        { name: "Downlifters", desc: "Low-pitched sweeps downward at the start of drops for impact. Subtle rumble, not dramatic.", color: "#666" },
        { name: "Textural Noise", desc: "Granular textures, vinyl crackle, distant industrial sounds. Always present but buried. Adds depth and darkness to the stereo field.", color: "#555" },
      ]
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {sounds.map((cat) => (
        <div key={cat.category}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 3, color: COLORS.accent, fontWeight: 600 }}>{cat.category}</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
            {cat.items.map((item) => (
              <div key={item.name} style={{
                display: "flex",
                gap: 12,
                padding: "8px 12px",
                background: `${item.color}08`,
                borderLeft: `3px solid ${item.color}`,
                borderRadius: "0 6px 6px 0",
              }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: item.color, fontWeight: 600, width: 100, flexShrink: 0 }}>{item.name}</span>
                <span style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: COLORS.textMuted, lineHeight: 1.5 }}>{item.desc}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function FXPlacementMap() {
  const placements = [
    { fx: "Noise Riser", where: "Last 4-8 bars before any DROP or PEAK", purpose: "Builds tension. Filter sweep up with white noise." },
    { fx: "Reverse Crash", where: "Last 1 bar before DROP", purpose: "Impact marker. Signals the transition point." },
    { fx: "Downlifter", where: "Bar 1 of DROP or PEAK", purpose: "Low rumble that grounds the new section." },
    { fx: "Horn/Stab", where: "Beats 1 and 3 during PEAK sections", purpose: "Accent the groove. Punctuate the rhythm." },
    { fx: "Snare Roll", where: "Last 2-4 bars of BUILD", purpose: "16th or 32nd note snare/clap roll accelerating." },
    { fx: "Filter Sweep", where: "Throughout BUILD sections", purpose: "Low-pass opening on pads/arps. Gradual reveal." },
    { fx: "Vocal Chop", where: "BREAK + first 8 bars of PEAK", purpose: "Emotional texture. Humanizes the peak moment." },
    { fx: "Delay Throw", where: "Last note before BREAK", purpose: "Single delay throw on a melodic element. Creates space." },
    { fx: "Reverb Swell", where: "BREAK sections", purpose: "Long reverb tails on exposed elements. Creates depth." },
    { fx: "Kick Roll", where: "Last 1 bar of BUILD (optional)", purpose: "Rapid kick pattern signaling the drop. Less common in their style." },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {placements.map((p, i) => (
        <div key={i} style={{
          display: "grid",
          gridTemplateColumns: "120px 1fr 1fr",
          gap: 12,
          padding: "8px 12px",
          background: i % 2 === 0 ? `${COLORS.cardBorder}33` : "transparent",
          borderRadius: 4,
          alignItems: "start",
        }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: COLORS.fx, fontWeight: 600 }}>{p.fx}</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: COLORS.text }}>{p.where}</span>
          <span style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, color: COLORS.textMuted }}>{p.purpose}</span>
        </div>
      ))}
    </div>
  );
}

function ProcessingChain() {
  const chains = [
    { element: "Kick", chain: "EQ (cut below 30Hz, boost 60Hz) > Saturation (light) > Compressor (fast attack) > Sidechain source", color: COLORS.kick },
    { element: "Bass", chain: "Mono below 120Hz > Saturation > Sidechain from kick (4-6dB) > Low-pass filter ~200Hz on sub layer", color: COLORS.bass },
    { element: "Arps", chain: "Delay (dotted 8th, 25-35% wet) > Reverb (hall, long tail) > LP filter (automate cutoff) > Sidechain (subtle)", color: COLORS.arp },
    { element: "Pads", chain: "Stereo widener > Reverb (cathedral, 70%+ wet) > LP filter (automate) > Sidechain (4-8dB pump)", color: COLORS.pad },
    { element: "Lead", chain: "Slight detuning > Delay (1/4 note) > Reverb (plate) > EQ (cut lows below 200Hz)", color: COLORS.lead },
    { element: "Vocals", chain: "Pitch shift > Granular processing > Heavy reverb > HP filter 300Hz > Delay throws", color: COLORS.vocal },
    { element: "Master", chain: "Soft clipper > EQ (gentle smile curve) > Glue compressor (2-3dB GR) > Limiter (-0.5dB ceiling) > LUFS target: -8 to -6", color: COLORS.accent },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {chains.map((c, i) => (
        <div key={i} style={{
          display: "flex",
          gap: 12,
          padding: "8px 12px",
          borderLeft: `3px solid ${c.color}`,
          background: `${c.color}08`,
          borderRadius: "0 6px 6px 0",
          alignItems: "start",
        }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: c.color, fontWeight: 600, width: 60, flexShrink: 0 }}>{c.element}</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: COLORS.textMuted, lineHeight: 1.5 }}>{c.chain}</span>
        </div>
      ))}
    </div>
  );
}

const tabs = [
  { id: "overview", label: "OVERVIEW" },
  { id: "arrangement", label: "ARRANGEMENT" },
  { id: "sounds", label: "SOUND PALETTE" },
  { id: "fx", label: "FX + PROCESSING" },
  { id: "catalog", label: "CATALOG DATA" },
];

export default function TownshipRebellion() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div style={{
      background: COLORS.bg,
      minHeight: "100vh",
      color: COLORS.text,
      fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.cardBorder}; border-radius: 3px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Header */}
      <div style={{ padding: "32px 24px 0", maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ marginBottom: 4 }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 4, color: COLORS.accent }}>PRODUCTION FRAMEWORK</span>
        </div>
        <h1 style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 28, fontWeight: 700, color: COLORS.text, lineHeight: 1.2 }}>
          Township Rebellion
        </h1>
        <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 13, color: COLORS.textMuted, marginTop: 6, lineHeight: 1.5, maxWidth: 600 }}>
          Melodic House & Techno production blueprint. Arrangement frameworks, sound design, FX placement, and sequencing maps for Ableton.
        </p>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 0, marginTop: 24, borderBottom: `1px solid ${COLORS.cardBorder}`, overflowX: "auto" }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                letterSpacing: 1.5,
                padding: "10px 16px",
                background: "none",
                border: "none",
                color: activeTab === tab.id ? COLORS.accent : COLORS.textMuted,
                borderBottom: activeTab === tab.id ? `2px solid ${COLORS.accent}` : "2px solid transparent",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.15s",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "32px 24px 64px", maxWidth: 1000, margin: "0 auto" }}>

        {activeTab === "overview" && (
          <div>
            <Section title="TEMPO DISTRIBUTION" subtitle="BPM analysis across 26 Township Rebellion originals and remixes. The sweet spot is 120-124 BPM (highlighted), with occasional peak-time tracks pushing to 128-132.">
              <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 8, padding: 20 }}>
                <BPMChart />
                <div style={{ display: "flex", gap: 24, marginTop: 20, flexWrap: "wrap" }}>
                  <div style={{ background: `${COLORS.accent}10`, padding: "10px 16px", borderRadius: 6, flex: 1, minWidth: 150 }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: COLORS.textMuted, letterSpacing: 2 }}>SWEET SPOT</span>
                    <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, color: COLORS.accent, fontWeight: 700, marginTop: 4 }}>122-123</p>
                    <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>BPM for signature melodic tracks</p>
                  </div>
                  <div style={{ background: `${COLORS.cardBorder}40`, padding: "10px 16px", borderRadius: 6, flex: 1, minWidth: 150 }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: COLORS.textMuted, letterSpacing: 2 }}>FULL RANGE</span>
                    <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, color: COLORS.text, fontWeight: 700, marginTop: 4 }}>120-132</p>
                    <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>Slower = melodic, faster = peak time</p>
                  </div>
                  <div style={{ background: `${COLORS.cardBorder}40`, padding: "10px 16px", borderRadius: 6, flex: 1, minWidth: 150 }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: COLORS.textMuted, letterSpacing: 2 }}>AVG DURATION</span>
                    <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, color: COLORS.text, fontWeight: 700, marginTop: 4 }}>7:00-8:00</p>
                    <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>Extended club mixes, DJ-friendly</p>
                  </div>
                </div>
              </div>
            </Section>

            <Section title="KEY & SCALE DISTRIBUTION" subtitle="Minor keys dominate their catalog, creating the signature shadowy, melancholic atmosphere. F minor and C minor appear most frequently. Subwoofer-friendly root notes (F, C, Bb, A) are strongly preferred.">
              <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 8, padding: 20 }}>
                <KeyChart />
                <div style={{ display: "flex", gap: 16, marginTop: 20, flexWrap: "wrap" }}>
                  <div style={{ background: `${COLORS.break_}10`, padding: "8px 14px", borderRadius: 6, border: `1px solid ${COLORS.break_}30` }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: COLORS.break_ }}>MINOR KEYS: ~55%</span>
                  </div>
                  <div style={{ background: `${COLORS.arp}10`, padding: "8px 14px", borderRadius: 6, border: `1px solid ${COLORS.arp}30` }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: COLORS.arp }}>MAJOR KEYS: ~45%</span>
                  </div>
                  <div style={{ background: `${COLORS.cardBorder}40`, padding: "8px 14px", borderRadius: 6 }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: COLORS.textMuted }}>TOP ROOTS: F, C, Bb, D, A, E</span>
                  </div>
                </div>
              </div>
            </Section>

            <Section title="SIGNATURE DNA" subtitle="The core characteristics that define a Township Rebellion track.">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { label: "SHADOWY PROGRESSIONS", desc: "Dark, evolving chord movements. Minor keys with occasional major lifts. Slow harmonic rhythm (chord changes every 2-4 bars)." },
                  { label: "PULSATING KICKS", desc: "The 4/4 kick never stops being the anchor. Warm, round, not aggressive. Sidechain everything against it for that pump." },
                  { label: "NARRATIVE APPROACH", desc: "Each track tells a story. Intro sets the scene, the break is the emotional center, the peak is the climax, outro is resolution." },
                  { label: "FLUTTERING ARPEGGIOS", desc: "16th note arps with heavy delay. This is the most identifiable element. Filtered, automated, always evolving. Often two arps in counterpoint." },
                  { label: "SUBTLE VOCAL ACCENTS", desc: "Not full vocals. Chopped syllables, processed and reverb-heavy. Gender-ambiguous. Appear in breaks and peaks for human warmth." },
                  { label: "SLOW-BURN BUILDS", desc: "Nothing happens fast. Elements are introduced gradually over 16-32 bars. Tension builds through filtering and layering, not volume." },
                ].map((item, i) => (
                  <div key={i} style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardBorder}`,
                    borderRadius: 8,
                    padding: "14px 16px",
                  }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 2, color: COLORS.accent }}>{item.label}</span>
                    <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: COLORS.textMuted, marginTop: 6, lineHeight: 1.5 }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        )}

        {activeTab === "arrangement" && (
          <div>
            <Section title="ARRANGEMENT FRAMEWORKS" subtitle="Three frameworks covering Township Rebellion's range. Hover over sections for detailed breakdowns. The element presence map shows which layers are active in each section.">
              {frameworks.map((fw, i) => (
                <ArrangementMap key={i} framework={fw} />
              ))}
            </Section>

            <Section title="GOLDEN RULES OF TR ARRANGEMENT" subtitle="Principles that hold across all three frameworks.">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { rule: "8-BAR GRID", detail: "Every section length is a multiple of 8 bars. Never break this grid. 8, 16, 24, 32 bars per section." },
                  { rule: "THE 50% BREAK RULE", detail: "The main emotional break happens at roughly the 45-55% mark of the track. This is the turning point of the narrative." },
                  { rule: "ELEMENT ADDITION = 1 PER 8 BARS", detail: "Never add more than one new major element per 8-bar phrase. Kick at bar 1, hats at bar 9, bass at bar 17, etc." },
                  { rule: "FILTER IS THE BUILD", detail: "Builds are not about adding elements. They are about opening filters on existing elements. The arp and pad are already there, just filtered down." },
                  { rule: "KICK OUT = EMOTIONAL PEAK", detail: "When the kick drops out for a break, that silence IS the emotional moment. The longer the kick is absent, the bigger the return." },
                  { rule: "DUAL ARP COUNTERPOINT", detail: "In peaks, introduce a second arp that plays a counter-rhythm or counter-melody to the main arp. Creates the signature layered texture." },
                  { rule: "NEVER FULL STOP", detail: "Something is always playing. Even in breaks, a pad tail or reverb wash fills the space. No silence, only varying density." },
                ].map((item, i) => (
                  <div key={i} style={{
                    display: "flex",
                    gap: 16,
                    padding: "10px 14px",
                    background: i % 2 === 0 ? `${COLORS.card}` : "transparent",
                    borderRadius: 6,
                    alignItems: "start",
                  }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: COLORS.accent, fontWeight: 700, width: 200, flexShrink: 0 }}>{item.rule}</span>
                    <span style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: COLORS.textMuted, lineHeight: 1.5 }}>{item.detail}</span>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        )}

        {activeTab === "sounds" && (
          <div>
            <Section title="SOUND PALETTE" subtitle="Every sound element used in a Township Rebellion track, what it sounds like, and how it functions in the mix.">
              <SoundPalette />
            </Section>

            <Section title="RECOMMENDED ABLETON TOOLS" subtitle="Plugin and instrument suggestions mapped to their sound palette.">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  { sound: "Arps", tools: "Wavetable, Serum, Diva. Short pluck preset, add Delay (dotted 8th) and Auto Filter." },
                  { sound: "Pads", tools: "Omnisphere, Pigments, Wavetable. Layer two: one warm analog, one granular texture. Long attack/release." },
                  { sound: "Bass", tools: "Operator (sine + triangle), Serum sub bass. Keep it simple. Mono. Sidechain Compressor from kick." },
                  { sound: "Horn Stab", tools: "Serum or Massive. 2-3 detuned saws through distortion + bandpass filter. Short amp envelope." },
                  { sound: "Kick", tools: "Sample-based (Splice, KSHMR pack) or Kick 2 plugin. Layer click transient + sub body." },
                  { sound: "Vocals", tools: "Splice vocal chops, process through Granulator II, PaulStretch, or Portal by Output." },
                  { sound: "Textures", tools: "Granulator II on field recordings. RC-20 for vinyl texture. Convolution Reverb on noise." },
                  { sound: "Risers", tools: "White noise through Auto Filter (LP, automate cutoff). Or Serum noise oscillator with pitch env." },
                ].map((item, i) => (
                  <div key={i} style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardBorder}`,
                    borderRadius: 6,
                    padding: "10px 14px",
                  }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: COLORS.accent, fontWeight: 600 }}>{item.sound}</span>
                    <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, color: COLORS.textMuted, marginTop: 4, lineHeight: 1.5 }}>{item.tools}</p>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        )}

        {activeTab === "fx" && (
          <div>
            <Section title="FX PLACEMENT MAP" subtitle="Where specific effects and transitional elements are placed within the arrangement. These placements are consistent across their catalog.">
              <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 8, padding: 20 }}>
                <div style={{ display: "grid", gridTemplateColumns: "120px 1fr 1fr", gap: 12, marginBottom: 12, paddingBottom: 8, borderBottom: `1px solid ${COLORS.cardBorder}` }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: COLORS.textMuted, letterSpacing: 2 }}>FX TYPE</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: COLORS.textMuted, letterSpacing: 2 }}>PLACEMENT</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: COLORS.textMuted, letterSpacing: 2 }}>PURPOSE</span>
                </div>
                <FXPlacementMap />
              </div>
            </Section>

            <Section title="SIGNAL PROCESSING CHAINS" subtitle="Per-element processing chains. These create the signature Township Rebellion mix character: warm, deep, wide, pumping.">
              <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 8, padding: 20 }}>
                <ProcessingChain />
              </div>
            </Section>

            <Section title="AUTOMATION TARGETS" subtitle="Key parameters to automate for movement and evolution throughout the track.">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  { param: "Arp Filter Cutoff", motion: "Slowly open from bar 1 of BUILD through the DROP. Close again going into BREAK.", importance: "CRITICAL" },
                  { param: "Pad Filter Cutoff", motion: "Mirror the arp filter but slower. Fully open in PEAK sections only.", importance: "CRITICAL" },
                  { param: "Reverb Send Level", motion: "Increase reverb sends during BREAK. Reduce during DROP for clarity.", importance: "HIGH" },
                  { param: "Delay Feedback", motion: "Increase slightly during BUILD for washy buildup. Snap back to normal at DROP.", importance: "HIGH" },
                  { param: "Bass Sidechain Depth", motion: "Deeper pump in DROP/PEAK. Lighter pump in GROOVE sections.", importance: "MEDIUM" },
                  { param: "Stereo Width", motion: "Narrow in INTRO, expand throughout. Maximum width in PEAK. Narrow again in OUTRO.", importance: "MEDIUM" },
                ].map((item, i) => (
                  <div key={i} style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardBorder}`,
                    borderRadius: 6,
                    padding: "10px 14px",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: COLORS.text, fontWeight: 600 }}>{item.param}</span>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: item.importance === "CRITICAL" ? COLORS.drop : item.importance === "HIGH" ? COLORS.build : COLORS.textMuted }}>{item.importance}</span>
                    </div>
                    <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, color: COLORS.textMuted, marginTop: 6, lineHeight: 1.5 }}>{item.motion}</p>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        )}

        {activeTab === "catalog" && (
          <div>
            <Section title="FULL CATALOG REFERENCE" subtitle="Every analyzed track with BPM, key, mode, duration, and year. Use this as a reference when picking tempo and key for your own tracks.">
              <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 8, padding: 20, overflowX: "auto" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 60px 60px 60px 60px 50px", gap: 8, paddingBottom: 8, marginBottom: 8, borderBottom: `1px solid ${COLORS.cardBorder}`, minWidth: 500 }}>
                  {["TRACK", "BPM", "KEY", "MODE", "DUR", "YEAR"].map(h => (
                    <span key={h} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: COLORS.textMuted, letterSpacing: 2 }}>{h}</span>
                  ))}
                </div>
                {trackData.sort((a,b) => a.bpm - b.bpm).map((t, i) => (
                  <div key={i} style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 60px 60px 60px 60px 50px",
                    gap: 8,
                    padding: "6px 0",
                    borderBottom: `1px solid ${COLORS.cardBorder}22`,
                    minWidth: 500,
                  }}>
                    <span style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12, color: COLORS.text }}>{t.name}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: t.bpm <= 124 ? COLORS.accent : COLORS.textMuted }}>{t.bpm}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: COLORS.text }}>{t.key}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: t.mode === "minor" ? COLORS.break_ : COLORS.arp }}>{t.mode}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: COLORS.textMuted }}>{t.dur}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: COLORS.textMuted }}>{t.year}</span>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        )}
      </div>
    </div>
  );
}
