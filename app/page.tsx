"use client";

import { useMemo, useRef, useState } from "react";
import {
  AlignLeft, ArrowDown, ArrowLeft, ArrowUp, BookOpen, Check, ChevronDown,
  ChevronLeft, ChevronRight, Copy, Download, FilePlus2, ImagePlus, LayoutGrid,
  Minus, MoreHorizontal, Plus, Printer, Settings2, Trash2, Type, Upload,
  ZoomIn, ZoomOut
} from "lucide-react";

type PageData = {
  id: number;
  eyebrow: string;
  title: string;
  body: string;
  background: string;
  accent: string;
  image?: string;
};

const initialPages: PageData[] = [
  { id: 1, eyebrow: "ISSUE 01  /  SPRING 2026", title: "The Art of\nLooking Closer", body: "A collection of ideas, people and perspectives shaping the world around us.\n\nWords by Editorial Team", background: "#e9e5dc", accent: "#a34e35" },
  { id: 2, eyebrow: "01  /  EDITOR'S NOTE", title: "A new point\nof view.", body: "Good print design gives ideas room to breathe. It creates rhythm, invites curiosity and turns a collection of pages into an experience.\n\nThis is your space to tell that story.", background: "#f4f0e8", accent: "#a34e35" },
  { id: 3, eyebrow: "02  /  THE FEATURE", title: "Made to\nbe remembered", body: "Build a visual story with considered typography, generous margins and imagery that earns its place on the page.", background: "#d9ded7", accent: "#334c43" }
];

const formats = {
  "A4": { width: 794, height: 1123, label: "210 × 297 mm" },
  "A5": { width: 559, height: 794, label: "148 × 210 mm" },
  "US Letter": { width: 816, height: 1056, label: "8.5 × 11 in" },
  "Square": { width: 850, height: 850, label: "210 × 210 mm" }
};

export default function Home() {
  const [pages, setPages] = useState(initialPages);
  const [activeId, setActiveId] = useState(1);
  const [format, setFormat] = useState<keyof typeof formats>("A4");
  const [zoom, setZoom] = useState(55);
  const [showSettings, setShowSettings] = useState(true);
  const [saved, setSaved] = useState(true);
  const uploadRef = useRef<HTMLInputElement>(null);
  const activePage = pages.find(p => p.id === activeId) ?? pages[0];
  const dimensions = formats[format];
  const update = (patch: Partial<PageData>) => {
    setPages(current => current.map(p => p.id === activeId ? { ...p, ...patch } : p));
    setSaved(false);
  };
  const addPage = () => {
    const id = Math.max(0, ...pages.map(p => p.id)) + 1;
    setPages([...pages, { id, eyebrow: `0${id}  /  NEW SECTION`, title: "Your new\npage", body: "Start writing your story here. Add a headline, supporting copy and imagery.", background: "#f4f0e8", accent: "#a34e35" }]);
    setActiveId(id);
    setSaved(false);
  };
  const duplicatePage = () => {
    const id = Math.max(0, ...pages.map(p => p.id)) + 1;
    setPages([...pages, { ...activePage, id, eyebrow: `0${id}  /  DUPLICATE` }]);
    setActiveId(id);
    setSaved(false);
  };
  const deletePage = () => {
    if (pages.length === 1) return;
    const next = pages.filter(p => p.id !== activeId);
    setPages(next);
    setActiveId(next[0].id);
    setSaved(false);
  };
  const pageNumber = useMemo(() => pages.findIndex(p => p.id === activeId) + 1, [pages, activeId]);
  const uploadImage = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update({ image: String(reader.result) });
    reader.readAsDataURL(file);
  };
  const printDocument = () => window.print();

  return (
    <main className="studio">
      <header className="topbar">
        <div className="brand"><div className="brand-mark">e.</div><div><strong>EIZORA</strong><span>PRINT STUDIO</span></div></div>
        <div className="document-name"><span className="status-dot" />Untitled publication <span className="save-state">{saved ? "Saved locally" : "Unsaved changes"}</span></div>
        <div className="top-actions">
          <button className="icon-button" title="Back"><ArrowLeft size={17}/></button>
          <button className="top-button" onClick={() => setShowSettings(!showSettings)}><Settings2 size={16}/> Workspace</button>
          <button className="export-button" onClick={printDocument}><Download size={16}/> Export PDF</button>
        </div>
      </header>

      <div className="workspace">
        <aside className="left-panel">
          <div className="panel-heading"><div><span className="overline">YOUR PUBLICATION</span><h2>Pages <span>{pages.length.toString().padStart(2, "0")}</span></h2></div><button className="square-button" onClick={addPage} title="Add page"><Plus size={17}/></button></div>
          <div className="page-list">
            {pages.map((page, index) => (
              <button key={page.id} className={`page-thumb ${activeId === page.id ? "selected" : ""}`} onClick={() => setActiveId(page.id)}>
                <div className="thumb-paper" style={{ background: page.background }}>
                  <small style={{ color: page.accent }}>{page.eyebrow}</small>
                  <strong>{page.title}</strong>
                  {page.image && <img src={page.image} alt="" />}
                  <i style={{ background: page.accent }} />
                </div>
                <span><b>{String(index + 1).padStart(2, "0")}</b> {page.title.replace("\n", " ")}</span>
              </button>
            ))}
          </div>
          <button className="add-page-button" onClick={addPage}><FilePlus2 size={16}/> Add new page</button>
          <div className="left-footer"><BookOpen size={15}/> Print is a permanent medium. Design with intention.</div>
        </aside>

        <section className="canvas-area">
          <div className="canvas-toolbar">
            <div className="crumb"><span>Publication</span><ChevronRight size={14}/><b>Page {String(pageNumber).padStart(2, "0")}</b></div>
            <div className="canvas-tools">
              <button className="tool-button" onClick={duplicatePage}><Copy size={15}/> Duplicate</button>
              <button className="tool-button danger" onClick={deletePage} disabled={pages.length === 1}><Trash2 size={15}/></button>
              <span className="tool-divider"/>
              <button className="tool-button" onClick={() => setZoom(Math.max(30, zoom - 5))}><ZoomOut size={15}/></button>
              <span className="zoom-label">{zoom}%</span>
              <button className="tool-button" onClick={() => setZoom(Math.min(90, zoom + 5))}><ZoomIn size={15}/></button>
            </div>
          </div>
          <div className="canvas-scroll">
            <div className="page-stage">
              <div className="page-paper" style={{ width: dimensions.width * zoom / 100, minHeight: dimensions.height * zoom / 100, background: activePage.background, color: "#252521" }}>
                <div className="paper-inner" style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top left", width: dimensions.width, minHeight: dimensions.height }}>
                  <div className="paper-topline"><span>{activePage.eyebrow}</span><span>EIZORA JOURNAL</span></div>
                  <div className="paper-content">
                    {activePage.image && <img className="feature-image" src={activePage.image} alt="Publication artwork"/>}
                    <div className="accent-rule" style={{ background: activePage.accent }}/>
                    <h1>{activePage.title}</h1>
                    <p>{activePage.body}</p>
                    <div className="paper-bottom"><span>INDEPENDENTLY PUBLISHED</span><b>{String(pageNumber).padStart(2, "0")}</b></div>
                  </div>
                </div>
              </div>
              <div className="page-caption">PAGE {String(pageNumber).padStart(2, "0")} <span>·</span> {format} FORMAT <span>·</span> {dimensions.label}</div>
            </div>
          </div>
          <div className="bottom-toolbar"><span><span className="live-dot"/> All changes stay in this browser</span><span>Print workspace <b>·</b> {format}</span></div>
        </section>

        {showSettings && <aside className="right-panel">
          <div className="right-heading"><div><span className="overline">DESIGN CONTROLS</span><h2>Page settings</h2></div><button className="square-button subtle" onClick={() => setShowSettings(false)}><ChevronRight size={17}/></button></div>
          <div className="control-section">
            <div className="section-title"><Type size={15}/> CONTENT <span>01</span></div>
            <label className="field-label">Eyebrow / section label</label>
            <input value={activePage.eyebrow} onChange={e => update({ eyebrow: e.target.value })}/>
            <label className="field-label">Headline</label>
            <textarea rows={3} value={activePage.title} onChange={e => update({ title: e.target.value })}/>
            <label className="field-label">Body copy</label>
            <textarea rows={6} value={activePage.body} onChange={e => update({ body: e.target.value })}/>
          </div>
          <div className="control-section">
            <div className="section-title"><LayoutGrid size={15}/> PAGE DESIGN <span>02</span></div>
            <label className="field-label">Page format</label>
            <select value={format} onChange={e => setFormat(e.target.value as keyof typeof formats)}>
              {Object.entries(formats).map(([key, value]) => <option key={key} value={key}>{key} · {value.label}</option>)}
            </select>
            <label className="field-label">Paper background</label>
            <div className="color-row"><div className="swatches">{["#f4f0e8", "#e9e5dc", "#d9ded7", "#252521", "#ffffff"].map(color => <button key={color} className={activePage.background === color ? "active" : ""} style={{ background: color }} onClick={() => update({ background: color })}/>)}</div><input className="color-input" type="color" value={activePage.background} onChange={e => update({ background: e.target.value })}/></div>
            <label className="field-label">Accent color</label>
            <div className="color-row"><div className="swatches">{["#a34e35", "#334c43", "#354b68", "#8a6d36", "#252521"].map(color => <button key={color} className={activePage.accent === color ? "active" : ""} style={{ background: color }} onClick={() => update({ accent: color })}/>)}</div><input className="color-input" type="color" value={activePage.accent} onChange={e => update({ accent: e.target.value })}/></div>
          </div>
          <div className="control-section">
            <div className="section-title"><ImagePlus size={15}/> IMAGERY <span>03</span></div>
            <button className="upload-button" onClick={() => uploadRef.current?.click()}><Upload size={16}/>{activePage.image ? "Replace image" : "Upload image"}<span>JPG, PNG or WEBP</span></button>
            <input ref={uploadRef} type="file" accept="image/*" hidden onChange={e => uploadImage(e.target.files?.[0])}/>
            {activePage.image && <button className="remove-image" onClick={() => update({ image: undefined })}>Remove image</button>}
          </div>
          <div className="right-footer"><span>BUILT FOR THE PRINTED PAGE</span><b>EIZORA / 01</b></div>
        </aside>}
      </div>
      <div className="print-document" aria-hidden="true">
        {pages.map((page, index) => {
          const printSize = format === "A4" ? ["210mm", "297mm"] : format === "A5" ? ["148mm", "210mm"] : format === "US Letter" ? ["215.9mm", "279.4mm"] : ["210mm", "210mm"];
          return <article className="print-page" key={page.id} style={{ width: printSize[0], height: printSize[1], background: page.background, color: "#252521" }}>
            <div className="print-page-inner">
              <div className="paper-topline"><span>{page.eyebrow}</span><span>EIZORA JOURNAL</span></div>
              <div className="paper-content">
                {page.image && <img className="feature-image" src={page.image} alt="" />}
                <div className="accent-rule" style={{ background: page.accent }}/>
                <h1>{page.title}</h1><p>{page.body}</p>
                <div className="paper-bottom"><span>INDEPENDENTLY PUBLISHED</span><b>{String(index + 1).padStart(2, "0")}</b></div>
              </div>
            </div>
          </article>;
        })}
      </div>
    </main>
  );
}