import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Compass,
  Disc3,
  ExternalLink,
  Feather,
  Map as MapIcon,
  Music2,
  Orbit,
} from "lucide-react";
import { Link } from "react-router-dom";
import EnchantedAtlas from "./EnchantedAtlas";
import WorldCanvas from "./WorldCanvas";
import DraggablePanel from "./DraggablePanel";
import { BUILDINGS_DATA } from "./buildingsData";
import { books } from "../data/books";
import { musicCategories } from "../data/music";
import { cosmosObjects } from "../data/cosmos";
import { poems } from "../data/poems";
import "./world.css";

const DEST_ICONS = {
  library: BookOpen,
  music: Music2,
  cosmos: Orbit,
  poetry: Feather,
};

/**
 * Stage 2 — Connected Magical Academy Interiors & Enchanted Parchment Atlas.
 * Reuses the approved Stage 1 outdoor world & atlas while revealing detailed,
 * distinct 3D interiors and real personal content inside each destination.
 */
export default function AdventureWorld() {
  const [viewMode, setViewMode] = useState("atlas"); // "atlas" | "grounds"
  const [activeBuilding, setActiveBuilding] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [markers, setMarkers] = useState([]);

  // Interactive destination states
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [activeMusicCat, setActiveMusicCat] = useState(musicCategories[0].id);
  const [selectedSongId, setSelectedSongId] = useState(null);
  const [selectedCelestialId, setSelectedCelestialId] = useState(null);
  const [selectedPoemId, setSelectedPoemId] = useState(null);

  const selectedBook = books.find((b) => b.id === selectedBookId) || null;
  const currentMusicCat = musicCategories.find((c) => c.id === activeMusicCat) || musicCategories[0];
  const selectedCelestial = cosmosObjects.find((o) => o.id === selectedCelestialId) || null;
  const selectedPoem = poems.find((p) => p.id === selectedPoemId) || null;

  const clearSubSelections = useCallback(() => {
    setSelectedBookId(null);
    setSelectedSongId(null);
    setSelectedCelestialId(null);
    setSelectedPoemId(null);
  }, []);

  const handleBackToAtlas = useCallback(() => {
    clearSubSelections();
    setActiveBuilding(null);
    setHoveredId(null);
    setViewMode("atlas");
  }, [clearSubSelections]);

  const handleSelectDestination = useCallback(
    (b) => {
      clearSubSelections();
      setActiveBuilding(b);
      setHoveredId(null);
      setViewMode("grounds");
    },
    [clearSubSelections]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (selectedBookId) setSelectedBookId(null);
        else if (selectedCelestialId) setSelectedCelestialId(null);
        else if (selectedPoemId) setSelectedPoemId(null);
        else if (activeBuilding) setActiveBuilding(null);
        else if (viewMode === "grounds") handleBackToAtlas();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeBuilding, selectedBookId, selectedCelestialId, selectedPoemId, viewMode, handleBackToAtlas]);

  const panelTitle = (() => {
    if (!activeBuilding) return "";
    if (activeBuilding.id === "library" && selectedBook) return "Grand Archive · Book";
    if (activeBuilding.id === "cosmos" && selectedCelestial) return "Observatory · Object";
    if (activeBuilding.id === "poetry" && selectedPoem) return "Writers' Tower · Poem";
    return activeBuilding.subtitle;
  })();

  return (
    <div className="dw-shell">
      {viewMode === "atlas" ? (
        <EnchantedAtlas
          onSelectDestination={handleSelectDestination}
          onExploreGrounds={() => {
            clearSubSelections();
            setActiveBuilding(null);
            setViewMode("grounds");
          }}
        />
      ) : (
        <>
          <WorldCanvas
            activeBuildingId={activeBuilding?.id || null}
            hoveredMarkerId={hoveredId}
            onSelectBuilding={handleSelectDestination}
            onSelectBook={(id) => setSelectedBookId(id)}
            onSelectCelestial={(id) => setSelectedCelestialId(id)}
            onSelectPoem={(id) => setSelectedPoemId(id)}
            onHoverChange={setHoveredId}
            onMarkersChange={setMarkers}
          />

          {/* Clean Top Bar — no decorative top-left badge */}
          <header className="dw-topbar dw-topbar--end">
            <div className="dw-topbar__actions">
              <button
                type="button"
                className="dw-map-shortcut"
                onClick={handleBackToAtlas}
                title="Back to Enchanted Atlas"
                aria-label="Back to Enchanted Atlas"
              >
                <MapIcon size={18} />
              </button>
              <Link to="/" className="dw-classic-link">
                ← Main Portfolio
              </Link>
            </div>
          </header>

          {/* Floating destination markers on the outdoor 3D grounds */}
          {!activeBuilding && (
            <div className="dw-marker-layer" aria-label="Academy destinations">
              {BUILDINGS_DATA.map((b) => {
                const m = markers.find((item) => item.id === b.id);
                if (!m || !m.visible) return null;
                const Icon = DEST_ICONS[b.id] || Orbit;
                const isHot = hoveredId === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    className={`dw-map-marker ${isHot ? "is-hovered" : ""}`}
                    style={{ left: `${m.x}px`, top: `${m.y}px` }}
                    onMouseEnter={() => setHoveredId(b.id)}
                    onMouseLeave={() => setHoveredId((prev) => (prev === b.id ? null : prev))}
                    onClick={() => handleSelectDestination(b)}
                  >
                    <span className="dw-map-marker__row">
                      <span className="dw-map-marker__dot" style={{ background: b.accent }} aria-hidden="true" />
                      <Icon size={13} style={{ color: b.accent }} />
                      <span className="dw-map-marker__name">{b.name}</span>
                    </span>
                    <span className="dw-map-marker__desc">{b.subtitle}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Movable Black/Charcoal/Gold Interactive Panel */}
          <AnimatePresence mode="wait">
            {activeBuilding && (
              <DraggablePanel
                key={activeBuilding.id}
                title={panelTitle}
                accent={activeBuilding.accent}
                ariaLabel={`${activeBuilding.name} panel`}
              >
                <span className="dw-interior-card__tag">{activeBuilding.subtitle}</span>
                <h2 className="dw-interior-card__title">{activeBuilding.name}</h2>
                <p className="dw-interior-card__tagline">{activeBuilding.shortDesc}</p>

                {/* 1. LIBRARY — The Grand Archive */}
                {activeBuilding.id === "library" &&
                  (selectedBook ? (
                    <div className="dw-list-block">
                      <button
                        type="button"
                        className="dw-back-mini"
                        onClick={() => setSelectedBookId(null)}
                      >
                        <ArrowLeft size={12} /> Back to Bookshelf
                      </button>
                      
<div
  className="dw-book-cover"
  style={{
    background: selectedBook.coverImage
      ? "#171512"
      : `linear-gradient(145deg, ${selectedBook.coverColor || "#5c3a21"}, #171512)`,
    borderColor: selectedBook.accentColor || "#d4a853",
    overflow: "hidden",
    padding: selectedBook.coverImage ? 0 : undefined,
  }}
>
  {selectedBook.coverImage ? (
    <img
      src={selectedBook.coverImage}
      alt={`${selectedBook.title} book cover`}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        maxHeight: "300px",
        objectFit: "contain",
        borderRadius: "inherit",
      }}
    />
  ) : (
    <>
      <span className="dw-book-cover__title">
        {selectedBook.title}
      </span>
      <span className="dw-book-cover__author">
        {selectedBook.author}
      </span>
    </>
  )}
</div>

                      <p className="dw-detail-text">{selectedBook.description}</p>
                      <div className="dw-interior-card__note" style={{ marginBottom: 0 }}>
                        <BookOpen size={14} className="dw-interior-card__icon" />
                        <span>
                          <strong>My Notes:</strong>{" "}
                          {selectedBook.review ||
                            "Add your personal thoughts anytime inside src/data/books.js."}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="dw-list-block">
                      <div className="dw-list-head">
                        <BookOpen size={13} /> Click a book on the reading table or below:
                      </div>
                      {books.map((bk) => (
                        <button
                          key={bk.id}
                          type="button"
                          className="dw-book-row"
                          onClick={() => setSelectedBookId(bk.id)}
                        >
                          <span
                            className="dw-book-spine"
                            style={{ background: bk.coverColor || "#7d2e2e" }}
                            aria-hidden="true"
                          />
                          <span className="dw-book-row__meta">
                            <span className="dw-item-title">{bk.title}</span>
                            <span className="dw-item-sub">{bk.author}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  ))}

                {/* 2. MUSIC SCHOOL — The Conservatory */}
                {activeBuilding.id === "music" && (
                  <div className="dw-list-block">
                    <div className="dw-eq-row" aria-hidden="true">
                      <Disc3 size={15} className="dw-vinyl-spin" />
                      <div className="dw-eq-bars">
                        <span /><span /><span /><span /><span />
                      </div>
                      <span className="dw-eq-caption">Select any track</span>
                    </div>

                    <div className="dw-music-cats">
                      {musicCategories.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          className={`dw-music-cat-btn ${cat.id === activeMusicCat ? "is-active" : ""}`}
                          onClick={() => {
                            setActiveMusicCat(cat.id);
                            setSelectedSongId(null);
                          }}
                        >
                          {cat.title}
                        </button>
                      ))}
                    </div>

                    <div className="dw-music-panel">
                      <div className="dw-list-head">
                        <Music2 size={13} /> {currentMusicCat.title}
                      </div>
                      <p className="dw-detail-text">{currentMusicCat.description}</p>

                      {currentMusicCat.songs.length > 0 && (
                        <div className="dw-song-list">
                          {currentMusicCat.songs.map((song) => {
                            const isPicked = selectedSongId === song.id;
                            return (
                              <button
                                key={song.id}
                                type="button"
                                className={`dw-song-row ${isPicked ? "is-selected" : ""}`}
                                onClick={() => setSelectedSongId(isPicked ? null : song.id)}
                              >
                                <Disc3 size={13} className="dw-song-disc" />
                                <span className="dw-song-row__meta">
                                  <span className="dw-item-title">{song.title}</span>
                                  {song.artist && <span className="dw-item-sub">{song.artist}</span>}
                                </span>
                                {song.link && (
                                  <a
                                    href={song.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="dw-song-link"
                                    onClick={(e) => e.stopPropagation()}
                                    aria-label={`Open ${song.title}`}
                                  >
                                    <ExternalLink size={12} />
                                  </a>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {selectedSongId && (
                        <p className="dw-detail-text dw-muted">
                          
                        </p>
                      )}

                      {currentMusicCat.emptyHint && (
                        <p className="dw-detail-text dw-muted">{currentMusicCat.emptyHint}</p>
                      )}
                    </div>
                  </div>
                )}

                {/* 3. COSMOS — The Celestial Observatory */}
                {activeBuilding.id === "cosmos" &&
                  (selectedCelestial ? (
                    <div className="dw-list-block">
                      <button
                        type="button"
                        className="dw-back-mini"
                        onClick={() => setSelectedCelestialId(null)}
                      >
                        <ArrowLeft size={12} /> Back to Observatory
                      </button>
                      <div className="dw-celestial-hero">
                        <span
                          className="dw-celestial-orb"
                          style={{ background: selectedCelestial.color }}
                          aria-hidden="true"
                        />
                        <div>
                          <div className="dw-item-title">{selectedCelestial.name}</div>
                          <div className="dw-item-sub">{selectedCelestial.type}</div>
                        </div>
                      </div>
                      <p className="dw-detail-text">
                        <strong>Distance:</strong> {selectedCelestial.distance}
                      </p>
                      <p className="dw-detail-text">{selectedCelestial.summary}</p>
                      <div className="dw-interior-card__note" style={{ marginBottom: 0 }}>
                        <Orbit size={14} className="dw-interior-card__icon" />
                        <span>{selectedCelestial.fact}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="dw-list-block">
                      <div className="dw-list-head">
                        <Orbit size={13} /> Click a planet on the orrery or select below:
                      </div>
                      {cosmosObjects.map((obj) => (
                        <button
                          key={obj.id}
                          type="button"
                          className="dw-book-row"
                          onClick={() => setSelectedCelestialId(obj.id)}
                        >
                          <span
                            className="dw-celestial-dot"
                            style={{ background: obj.color }}
                            aria-hidden="true"
                          />
                          <span className="dw-book-row__meta">
                            <span className="dw-item-title">{obj.name}</span>
                            <span className="dw-item-sub">{obj.type}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  ))}

                {/* 4. POETRY SCHOOL — The Writers' Tower */}
                {activeBuilding.id === "poetry" &&
                  (selectedPoem ? (
                    <div className="dw-list-block">
                      <button
                        type="button"
                        className="dw-back-mini"
                        onClick={() => setSelectedPoemId(null)}
                      >
                        <ArrowLeft size={12} /> Back to Poetry Wall
                      </button>
                      <div className="dw-poem-reader">
                        <h3 className="dw-poem-title">{selectedPoem.title}</h3>
                        {selectedPoem.author && (
                          <div className="dw-poem-author">— {selectedPoem.author}</div>
                        )}
                        <pre className="dw-poem-body">{selectedPoem.text}</pre>
                        {selectedPoem.notes && (
                          <p className="dw-detail-text dw-muted">{selectedPoem.notes}</p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="dw-list-block">
                      <div className="dw-list-head">
                        <Feather size={13} /> Poetry Display Wall
                      </div>
                      {poems.length > 0 ? (
                        poems.map((pm) => (
                          <button
                            key={pm.id}
                            type="button"
                            className="dw-book-row"
                            onClick={() => setSelectedPoemId(pm.id)}
                          >
                            <span className="dw-book-row__meta">
                              <span className="dw-item-title">{pm.title}</span>
                              {pm.author && <span className="dw-item-sub">{pm.author}</span>}
                            </span>
                          </button>
                        ))
                      ) : (
                        <div className="dw-interior-card__note" style={{ marginBottom: 0 }}>
                          <Feather size={14} className="dw-interior-card__icon" />
                          <span>
                            Ready for your own poems — nothing is invented or attributed here. Add poems anytime in <code>src/data/poems.js</code>.
                          </span>
                        </div>
                      )}
                    </div>
                  ))}

                <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", marginTop: "0.5rem" }}>
                  <button
                    type="button"
                    className="dw-return-btn"
                    onClick={() => {
                      clearSubSelections();
                      setActiveBuilding(null);
                    }}
                  >
                    <Compass size={14} /> View Full Academy Grounds
                  </button>
                  <button
                    type="button"
                    className="dw-secondary-btn"
                    onClick={handleBackToAtlas}
                  >
                    <MapIcon size={14} /> Return to Enchanted Atlas
                  </button>
                </div>
                <div className="dw-esc-hint">Esc to step back · Drag header to move</div>
              </DraggablePanel>
            )}
          </AnimatePresence>

          {/* Bottom quick-jump destination bar over 3D grounds */}
          <AnimatePresence>
            {!activeBuilding && (
              <motion.nav
                className="dw-path-hud"
                aria-label="Choose a destination"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
              >
                <div className="dw-trail-bar">
                  {BUILDINGS_DATA.map((b) => {
                    const Icon = DEST_ICONS[b.id] || Orbit;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        className={`dw-trail-chip ${hoveredId === b.id ? "is-active" : ""}`}
                        onMouseEnter={() => setHoveredId(b.id)}
                        onMouseLeave={() => setHoveredId((prev) => (prev === b.id ? null : prev))}
                        onClick={() => handleSelectDestination(b)}
                      >
                        <Icon size={13} />
                        <span>{b.name}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
