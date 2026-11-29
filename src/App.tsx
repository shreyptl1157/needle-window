import { useState } from "react";
import {
  AudioLines,
  ChevronDown,
  CircleHelp,
  Disc3,
  Expand,
  Heart,
  ListMusic,
  Minus,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  Search,
  Settings2,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  X
} from "lucide-react";
import "./styles.css";

type StyleId = "ship" | "fisheye" | "visual" | "fisheye-visual" | "codestyle" | "codestyle-visual" | "branches" | "web" | "constellation" | "native";

type LyricStyle = { id: StyleId; name: string; note: string; icon: string };
const styles: LyricStyle[] = [
  { id: "ship", name: "Ship", note: "Words drift across a floating wall", icon: "◈" },
  { id: "fisheye", name: "Fisheye", note: "A focused three-word lens", icon: "◎" },
  { id: "visual", name: "Visual", note: "A clean stack with word imagery", icon: "▤" },
  { id: "fisheye-visual", name: "Fisheye Visual", note: "Lens focus with visual accents", icon: "◉" },
  { id: "codestyle", name: "Codestyle", note: "Lyrics revealed like a code editor", icon: "⌘" },
  { id: "codestyle-visual", name: "Codestyle Visual", note: "Code-inspired with imagery", icon: "{ }" },
  { id: "branches", name: "Branches", note: "Words connect along a growing path", icon: "⑂" },
  { id: "web", name: "Web", note: "Lines radiate into a delicate web", icon: "✳" },
  { id: "constellation", name: "Constellation", note: "Words trace a starry pattern", icon: "✧" },
  { id: "native", name: "Native Design", note: "A conversational stream of lines", icon: "▰" }
];

const lyrics = ["I found a quiet place to breathe", "where the city fades to blue", "and every little light becomes", "a map that leads me back to you"];

function App() {
  const [selectedStyle, setSelectedStyle] = useState<StyleId>("ship");
  const [playing, setPlaying] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);
  const [activeTab, setActiveTab] = useState("Player");
  const [volume, setVolume] = useState(68);
  const selected = styles.find((style) => style.id === selectedStyle) ?? styles[0];

  return (
    <main className={fullScreen ? "app fullscreen" : "app"}>
      {!fullScreen && <header className="titlebar">
        <div className="brand"><div className="brand-mark"><Disc3 size={18} /></div><span>needle<span className="brand-light">window</span></span></div>
        <div className="drag-space">A little more feeling in every song</div>
        <div className="window-actions"><button aria-label="Minimize"><Minus size={15} /></button><button aria-label="Close"><X size={15} /></button></div>
      </header>}

      <div className="workspace">
        {!fullScreen && <aside className="sidebar">
          <div className="sidebar-label">YOUR SPACE</div>
          {[["Player", Disc3], ["Lyrics", AudioLines], ["Library", ListMusic]].map(([label, Icon]) => {
            const name = label as string;
            const IconComponent = Icon as typeof Disc3;
            return <button key={name} className={`nav-item ${activeTab === name ? "active" : ""}`} onClick={() => setActiveTab(name)}><IconComponent size={17} /><span>{name}</span>{name === "Lyrics" && <span className="nav-dot" />}</button>;
          })}
          <div className="sidebar-spacer" />
          <button className="nav-item"><Settings2 size={17} /><span>Preferences</span></button>
          <button className="nav-item"><CircleHelp size={17} /><span>Help & feedback</span></button>
          <div className="sidebar-footer"><div className="privacy-icon"><Heart size={13} /></div><div><strong>Always free</strong><small>No subscriptions. Ever.</small></div></div>
        </aside>}

        <section className="main-panel">
          <div className="topline"><div><span className="eyebrow">NOW PLAYING</span><button className="source-select">Demo session <ChevronDown size={14} /></button></div><div className="topline-actions"><span className="demo-badge"><span /> DEMO MODE</span><button className="icon-button" aria-label="Settings"><SlidersHorizontal size={17} /></button><button className="icon-button" aria-label="More"><MoreHorizontal size={18} /></button></div></div>

          <div className={`listening-scene scene-${selectedStyle}`}>
            <div className="scene-grain" />
            <div className="scene-light light-left" /><div className="scene-light light-right" />
            <div className="scene-topline"><span><span className="live-dot" /> VISUALIZER PREVIEW</span><button onClick={() => setFullScreen(!fullScreen)} className="scene-expand" title={fullScreen ? "Exit full screen" : "Full screen preview"}><Expand size={15} />{!fullScreen && <span>FULL SCREEN</span>}</button></div>
            <div className={`lyric-stage style-${selectedStyle}`}>
              {selectedStyle === "codestyle" || selectedStyle === "codestyle-visual" ? <div className="code-lyric"><span className="code-line">01</span><span>{lyrics[0]}</span><i /></div> : null}
              {selectedStyle === "native" ? <div className="chat-lyric"><span>{lyrics[0]}</span></div> : null}
              {selectedStyle === "branches" ? <div className="branch-path"><i /><i /><i /><i /><span>{lyrics[0]}</span></div> : null}
              {selectedStyle === "web" ? <div className="web-lines"><i /><i /><i /><i /><span>{lyrics[0]}</span></div> : null}
              {selectedStyle === "constellation" ? <div className="constellation-lines"><i /><i /><i /><i /><span>{lyrics[0]}</span></div> : null}
              {selectedStyle === "ship" ? <div className="ship-words"><span>{lyrics[0].split(" ").map((word, i) => <b key={`${word}-${i}`} style={{ "--i": i } as React.CSSProperties}>{word}</b>)}</span></div> : null}
              {selectedStyle.startsWith("fisheye") ? <div className="fisheye-lyric"><span>{lyrics[0].split(" ")[2]}</span><strong>{lyrics[0].split(" ")[3]}</strong><span>{lyrics[0].split(" ")[4]}</span></div> : null}
              {selectedStyle === "visual" || selectedStyle === "fisheye-visual" || selectedStyle === "codestyle-visual" ? <div className="visual-icon">✦</div> : null}
              <div className="secondary-lyric">{lyrics[1]}</div>
              <div className="third-lyric">{lyrics[2]}</div>
            </div>
            <div className="scene-caption"><span>{selected.name}</span><span>{selected.note}</span></div>
          </div>

          <div className="track-row"><div className="album-art"><div className="album-sun" /><div className="album-horizon" /><div className="album-disc"><div /></div></div><div className="track-meta"><strong>Quiet Place</strong><span>Afterglow Avenue · Night Drives</span></div><button className="heart-button" aria-label="Like track"><Heart size={18} /></button><div className="track-time">1:24 <span>/</span> 3:48</div></div>

          <div className="player-controls"><div className="transport"><button aria-label="Previous track"><SkipBack size={18} fill="currentColor" /></button><button className="play-button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}</button><button aria-label="Next track"><SkipForward size={18} fill="currentColor" /></button></div><div className="timeline"><div className="progress-track"><div /><span /></div><div className="time-labels"><span>1:24</span><span>3:48</span></div></div><div className="volume-control"><Volume2 size={17} /><input aria-label="Volume" type="range" min="0" max="100" value={volume} onChange={(event) => setVolume(Number(event.target.value))} /></div></div>

          {!fullScreen && <section className="styles-section"><div className="section-heading"><div><span className="eyebrow">MAKE IT YOURS</span><h2>Choose a visual style</h2></div><button className="text-button"><Search size={14} /> Preview styles</button></div><div className="style-grid">{styles.map((style) => <button key={style.id} onClick={() => setSelectedStyle(style.id)} className={`style-card ${selectedStyle === style.id ? "chosen" : ""}`}><span className={`style-glyph glyph-${style.id}`}>{style.icon}</span><span className="style-name">{style.name}</span>{selectedStyle === style.id && <span className="selected-mark">✓</span>}</button>)}</div></section>}
        </section>

        {!fullScreen && <aside className="right-panel"><div className="right-heading"><div><span className="eyebrow">YOUR SETUP</span><h3>Listening room</h3></div><button className="icon-button"><MoreHorizontal size={18} /></button></div><div className="room-art"><div className="room-sun" /><div className="room-hill hill-one" /><div className="room-hill hill-two" /><div className="room-vinyl"><div /></div><Sparkles className="room-sparkle" size={19} /></div><div className="room-copy"><strong>Late-night glow</strong><span>A calm space for focused listening.</span></div><button className="customize-button"><Plus size={15} /> Customize appearance</button><div className="divider" /><div className="setting-row"><div className="setting-icon"><AudioLines size={16} /></div><div><strong>Lyrics overlay</strong><span>Preview active</span></div><div className="toggle on"><i /></div></div><div className="setting-row"><div className="setting-icon"><Expand size={15} /></div><div><strong>Display mode</strong><span>Desktop window</span></div><button className="tiny-chevron"><ChevronDown size={14} /></button></div><div className="setting-row"><div className="setting-icon"><SlidersHorizontal size={15} /></div><div><strong>Sync adjustment</strong><span>Fine-tune lyric timing</span></div><button className="tiny-chevron"><ChevronDown size={14} /></button></div><div className="privacy-card"><Heart size={15} /><span><strong>Made to stay free</strong><small>No account or payment needed.</small></span></div><div className="powered"><span className="powered-dot" /> Playing sample track</div></aside>}
      </div>
      <footer className="statusbar"><span><span className="status-indicator" /> Ready</span><span>Sample content · Integrations coming later</span><button><CircleHelp size={13} /> Help</button></footer>
    </main>
  );
}

export default App;
