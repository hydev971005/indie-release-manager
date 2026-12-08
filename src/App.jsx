import { useEffect, useMemo, useState } from "react";
import {
  STATUSES,
  STATUS_INFO,
  DISTRIBUTORS,
  GENRES,
  SEED_RELEASES,
  checklistFor,
  checklistProgress,
  formatDate,
  daysUntil,
  newReleaseId,
} from "./data/seed.js";

const STORAGE_KEY = "irm-releases-v1";

function loadReleases() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // corrupted storage -> fall through to seed
  }
  return structuredClone(SEED_RELEASES);
}

const EMPTY_FORM = {
  title: "",
  artist: "HY-",
  distributor: "RouteNote",
  releaseDate: "",
  upc: "",
  isrc: "",
  genre: "",
  language: "",
  explicit: false,
  aiDeclared: true,
  isCover: false,
  originalSongwriter: "",
  originalArtist: "",
  storeNote: "",
  status: "Mastering",
  notes: "",
};

function formFromRelease(r) {
  return {
    title: r.title,
    artist: r.artist,
    distributor: r.distributor,
    releaseDate: r.releaseDate ?? "",
    upc: r.upc,
    isrc: r.isrc,
    genre: r.genre,
    language: r.language,
    explicit: r.explicit,
    aiDeclared: r.aiDeclared,
    isCover: r.isCover,
    originalSongwriter: r.originalSongwriter,
    originalArtist: r.originalArtist,
    storeNote: r.storeNote,
    status: r.status,
    notes: r.notes,
  };
}

export default function App() {
  const [releases, setReleases] = useState(loadReleases);
  const [tab, setTab] = useState("overview");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [genreFilter, setGenreFilter] = useState("All");
  const [modal, setModal] = useState(null); // { mode: 'view'|'edit'|'add', id? }
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(releases));
    } catch {
      // storage full or unavailable — data still works in memory
    }
  }, [releases]);

  const stats = useMemo(() => {
    const counts = Object.fromEntries(STATUSES.map((s) => [s, 0]));
    for (const r of releases) counts[r.status] = (counts[r.status] ?? 0) + 1;
    return counts;
  }, [releases]);

  const nextRelease = useMemo(() => {
    const dated = releases
      .filter((r) => r.releaseDate && r.status !== "Live")
      .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));
    return dated[0] ?? null;
  }, [releases]);

  const genres = useMemo(() => {
    const set = new Set(releases.map((r) => r.genre).filter(Boolean));
    return [...set].sort();
  }, [releases]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return releases
      .filter((r) => (statusFilter === "All" ? true : r.status === statusFilter))
      .filter((r) => (genreFilter === "All" ? true : r.genre === genreFilter))
      .filter((r) =>
        !q
          ? true
          : [r.title, r.artist, r.genre, r.language, r.distributor, r.upc, r.isrc]
              .join(" ")
              .toLowerCase()
              .includes(q),
      )
      .sort((a, b) => {
        if (!a.releaseDate && !b.releaseDate) return a.title.localeCompare(b.title);
        if (!a.releaseDate) return 1;
        if (!b.releaseDate) return -1;
        return a.releaseDate.localeCompare(b.releaseDate);
      });
  }, [releases, query, statusFilter, genreFilter]);

  const timeline = useMemo(
    () =>
      [...releases].sort((a, b) => {
        if (!a.releaseDate && !b.releaseDate) return a.title.localeCompare(b.title);
        if (!a.releaseDate) return 1;
        if (!b.releaseDate) return -1;
        return a.releaseDate.localeCompare(b.releaseDate);
      }),
    [releases],
  );

  function advance(r) {
    const i = STATUSES.indexOf(r.status);
    if (i < 0 || i >= STATUSES.length - 1) return;
    setReleases((prev) =>
      prev.map((x) => (x.id === r.id ? { ...x, status: STATUSES[i + 1] } : x)),
    );
  }

  function removeRelease(id) {
    const r = releases.find((x) => x.id === id);
    if (!r) return;
    if (!window.confirm(`Delete “${r.title}”?\nThis cannot be undone.`)) return;
    setReleases((prev) => prev.filter((x) => x.id !== id));
    setModal(null);
  }

  function resetSeed() {
    if (
      !window.confirm(
        "Reset all data to the original 12-song seed?\nYour edits, additions and checklist progress will be lost.",
      )
    )
      return;
    setReleases(structuredClone(SEED_RELEASES));
  }

  function openAdd() {
    setForm({ ...EMPTY_FORM });
    setModal({ mode: "add" });
  }

  function openView(id) {
    setModal({ mode: "view", id });
  }

  function openEdit(id) {
    const r = releases.find((x) => x.id === id);
    if (!r) return;
    setForm(formFromRelease(r));
    setModal({ mode: "edit", id });
  }

  function saveForm(e) {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) {
      window.alert("Title is required.");
      return;
    }
    if (modal.mode === "add") {
      const r = {
        id: newReleaseId(title),
        ...form,
        title,
        releaseDate: form.releaseDate || null,
        checks: {},
      };
      setReleases((prev) => [...prev, r]);
      setModal({ mode: "view", id: r.id });
    } else {
      setReleases((prev) =>
        prev.map((x) =>
          x.id === modal.id
            ? { ...x, ...form, title, releaseDate: form.releaseDate || null }
            : x,
        ),
      );
      setModal({ mode: "view", id: modal.id });
    }
  }

  function toggleCheck(releaseId, item) {
    setReleases((prev) =>
      prev.map((x) =>
        x.id === releaseId
          ? { ...x, checks: { ...x.checks, [item]: !x.checks[item] } }
          : x,
      ),
    );
  }

  const modalRelease = modal?.id
    ? releases.find((x) => x.id === modal.id)
    : null;

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-text">
          <h1>Indie Release Manager</h1>
          <p>
            Track every song from master to stores — built from a real 12-song
            release journey (RouteNote, Douyin &amp; Qishui Music).
          </p>
        </div>
        <div className="hero-actions">
          <span className="artist-badge">Artist · HY-</span>
          <button className="btn primary" onClick={openAdd}>
            + Add release
          </button>
          <button className="btn ghost" onClick={resetSeed}>
            Reset seed data
          </button>
        </div>
      </header>

      <section className="stats" aria-label="Release statistics">
        <div className="stat">
          <span className="stat-num">{releases.length}</span>
          <span className="stat-label">Total releases</span>
        </div>
        {STATUSES.map((s) => (
          <button
            key={s}
            className={`stat status-${s.toLowerCase()} ${statusFilter === s ? "active" : ""}`}
            onClick={() => {
              setStatusFilter(statusFilter === s ? "All" : s);
              setTab("overview");
            }}
            title={`Filter by ${STATUS_INFO[s].label}`}
          >
            <span className="stat-num">{stats[s] ?? 0}</span>
            <span className="stat-label">{STATUS_INFO[s].label}</span>
          </button>
        ))}
        <div className="stat next">
          <span className="stat-num">
            {nextRelease ? formatDate(nextRelease.releaseDate) : "—"}
          </span>
          <span className="stat-label">
            {nextRelease
              ? `Next up: ${nextRelease.title} · ${daysUntil(nextRelease.releaseDate)} days to go`
              : "No dated release ahead"}
          </span>
        </div>
      </section>

      <nav className="tabs" aria-label="Views">
        {[
          ["overview", "Overview"],
          ["timeline", "Timeline"],
          ["checklist", "Checklist"],
        ].map(([key, label]) => (
          <button
            key={key}
            className={tab === key ? "tab active" : "tab"}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </nav>

      {tab === "overview" && (
        <section>
          <div className="filters">
            <input
              className="search"
              type="search"
              placeholder="Search title, artist, genre, UPC, ISRC…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search releases"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
            >
              <option value="All">All statuses</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_INFO[s].label}
                </option>
              ))}
            </select>
            <select
              value={genreFilter}
              onChange={(e) => setGenreFilter(e.target.value)}
              aria-label="Filter by genre"
            >
              <option value="All">All genres</option>
              {genres.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="empty">
              No releases match. Try clearing the search or filters — or add a
              new release.
            </p>
          ) : (
            <div className="grid">
              {filtered.map((r) => (
                <ReleaseCard
                  key={r.id}
                  r={r}
                  onAdvance={() => advance(r)}
                  onView={() => openView(r.id)}
                  onEdit={() => openEdit(r.id)}
                  onDelete={() => removeRelease(r.id)}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {tab === "timeline" && (
        <section className="timeline">
          <p className="section-note">
            Upcoming releases by date. Dates are target dates — distributors do
            not guarantee them.
          </p>
          <ol>
            {timeline.map((r) => {
              const d = daysUntil(r.releaseDate);
              return (
                <li key={r.id} className="timeline-row">
                  <div className="timeline-date">
                    <strong>{formatDate(r.releaseDate)}</strong>
                    <span>
                      {r.releaseDate
                        ? d > 0
                          ? `in ${d} day${d === 1 ? "" : "s"}`
                          : d === 0
                            ? "today"
                            : `${-d} day${d === -1 ? "" : "s"} ago`
                        : "date TBD"}
                    </span>
                  </div>
                  <div className="timeline-body">
                    <button
                      className="timeline-title"
                      onClick={() => openView(r.id)}
                    >
                      {r.title}
                    </button>
                    <span className="muted">
                      {r.artist} · {r.genre} · {r.distributor}
                    </span>
                  </div>
                  <StatusBadge status={r.status} />
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {tab === "checklist" && (
        <section>
          <p className="section-note">
            Each release gets its checklist automatically from its stage and
            flags (cover, Explicit, AI disclosure). Tick items off as you go —
            progress is saved in your browser.
          </p>
          <div className="checklist">
            {[...releases]
              .sort((a, b) => {
                const pa = checklistProgress(a);
                const pb = checklistProgress(b);
                return pa.done / pa.total - pb.done / pb.total;
              })
              .map((r) => {
                const items = checklistFor(r);
                const { done, total } = checklistProgress(r);
                return (
                  <article key={r.id} className="check-group">
                    <header>
                      <button
                        className="check-title"
                        onClick={() => openView(r.id)}
                      >
                        {r.title}
                      </button>
                      <span className="muted">
                        {done}/{total} done
                      </span>
                    </header>
                    <div
                      className="progress"
                      role="progressbar"
                      aria-valuenow={done}
                      aria-valuemax={total}
                    >
                      <span style={{ width: `${(done / total) * 100}%` }} />
                    </div>
                    <ul>
                      {items.map((item) => (
                        <li key={item}>
                          <label>
                            <input
                              type="checkbox"
                              checked={!!r.checks[item]}
                              onChange={() => toggleCheck(r.id, item)}
                            />
                            <span className={r.checks[item] ? "done" : ""}>
                              {item}
                            </span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
          </div>
        </section>
      )}

      <footer className="footer">
        Seed data: HY-’s real 12-song release plan — six submitted to RouteNote,
        three guofeng songs for Douyin + Qishui Music, three singles in
        preparation. Your edits live only in this browser (localStorage). Built
        with the AWS Amplify skill and deployed on Amplify Gen 3.
      </footer>

      {modal && (
        <ReleaseModal
          mode={modal.mode}
          release={modalRelease}
          form={form}
          setForm={setForm}
          onClose={() => setModal(null)}
          onSave={saveForm}
          onEdit={() => openEdit(modal.id)}
          onDelete={() => removeRelease(modal.id)}
          onAdvance={() => modalRelease && advance(modalRelease)}
          onToggleCheck={(item) => toggleCheck(modal.id, item)}
        />
      )}
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span className={`badge status-${status.toLowerCase()}`}>
      {STATUS_INFO[status].label}
    </span>
  );
}

function StatusStepper({ status }) {
  const idx = STATUSES.indexOf(status);
  return (
    <ol className="stepper" aria-label={`Pipeline: ${STATUS_INFO[status].label}`}>
      {STATUSES.map((s, i) => (
        <li
          key={s}
          className={i < idx ? "step done" : i === idx ? "step current" : "step"}
          title={STATUS_INFO[s].hint}
        >
          <span className="dot" />
          <span className="step-label">{STATUS_INFO[s].label}</span>
        </li>
      ))}
    </ol>
  );
}

function ReleaseCard({ r, onAdvance, onView, onEdit, onDelete }) {
  const { done, total } = checklistProgress(r);
  const d = daysUntil(r.releaseDate);
  const next = STATUSES[STATUSES.indexOf(r.status) + 1];
  return (
    <article className="card">
      <header>
        <h2>{r.title}</h2>
        <StatusBadge status={r.status} />
      </header>
      <p className="muted">
        {r.artist} · {r.genre} · {r.language}
      </p>
      <p className="muted">
        {r.distributor} ·{" "}
        {r.releaseDate
          ? `${formatDate(r.releaseDate)}${d >= 0 ? ` · in ${d} day${d === 1 ? "" : "s"}` : ""}`
          : "Release date TBD"}
      </p>
      <StatusStepper status={r.status} />
      <dl className="meta">
        <div>
          <dt>UPC</dt>
          <dd>{r.upc || "—"}</dd>
        </div>
        <div>
          <dt>ISRC</dt>
          <dd>{r.isrc || "—"}</dd>
        </div>
      </dl>
      <p className="flags">
        {r.explicit && <span className="flag explicit">Explicit</span>}
        {!r.explicit && <span className="flag clean">Clean</span>}
        {r.aiDeclared && <span className="flag ai">AI-assisted</span>}
        {r.isCover && <span className="flag cover">Cover</span>}
      </p>
      {r.isCover && r.storeNote && (
        <p className="warning" role="note">
          ⚠ {r.storeNote}
        </p>
      )}
      <p className="muted small">
        Checklist: {done}/{total} done
      </p>
      <div className="card-actions">
        <button className="btn primary small" onClick={onAdvance} disabled={!next}>
          {next ? `Advance → ${STATUS_INFO[next].label}` : "Live ✓"}
        </button>
        <button className="btn small" onClick={onView}>
          Details
        </button>
        <button className="btn small" onClick={onEdit}>
          Edit
        </button>
        <button
          className="btn small danger"
          onClick={onDelete}
          aria-label={`Delete ${r.title}`}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

function ReleaseModal({
  mode,
  release,
  form,
  setForm,
  onClose,
  onSave,
  onEdit,
  onDelete,
  onAdvance,
  onToggleCheck,
}) {
  const set = (key) => (e) => {
    const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: v }));
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        {mode === "view" && release && (
          <div className="detail">
            <h2>{release.title}</h2>
            <p className="muted">
              {release.artist} · {release.genre} · {release.language}
            </p>
            <p>
              <StatusBadge status={release.status} />{" "}
              <span className="muted">
                {release.distributor} · {formatDate(release.releaseDate)}
              </span>
            </p>
            <StatusStepper status={release.status} />
            <dl className="meta detail-meta">
              <div>
                <dt>UPC</dt>
                <dd>{release.upc || "—"}</dd>
              </div>
              <div>
                <dt>ISRC</dt>
                <dd>{release.isrc || "—"}</dd>
              </div>
              <div>
                <dt>Explicit</dt>
                <dd>{release.explicit ? "Yes" : "No"}</dd>
              </div>
              <div>
                <dt>AI declaration</dt>
                <dd>{release.aiDeclared ? "AI-assisted" : "Not declared"}</dd>
              </div>
              <div>
                <dt>Cover</dt>
                <dd>{release.isCover ? "Yes" : "No"}</dd>
              </div>
              {release.isCover && (
                <>
                  <div>
                    <dt>Original songwriter</dt>
                    <dd>{release.originalSongwriter || "—"}</dd>
                  </div>
                  <div>
                    <dt>Original artist</dt>
                    <dd>{release.originalArtist || "—"}</dd>
                  </div>
                </>
              )}
            </dl>
            {release.isCover && release.storeNote && (
              <p className="warning" role="note">
                ⚠ {release.storeNote}
              </p>
            )}
            {release.notes && <p className="notes">{release.notes}</p>}
            <h3>Checklist</h3>
            <ul className="check-list">
              {checklistFor(release).map((item) => (
                <li key={item}>
                  <label>
                    <input
                      type="checkbox"
                      checked={!!release.checks[item]}
                      onChange={() => onToggleCheck(item)}
                    />
                    <span className={release.checks[item] ? "done" : ""}>
                      {item}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
            <div className="modal-actions">
              <button className="btn primary" onClick={onAdvance}>
                Advance status
              </button>
              <button className="btn" onClick={onEdit}>
                Edit
              </button>
              <button className="btn danger" onClick={onDelete}>
                Delete
              </button>
            </div>
          </div>
        )}

        {(mode === "add" || mode === "edit") && (
          <form onSubmit={onSave} className="form">
            <h2>{mode === "add" ? "Add a release" : `Edit — ${release?.title}`}</h2>
            <label>
              Title *
              <input
                required
                value={form.title}
                onChange={set("title")}
                placeholder="Song title"
              />
            </label>
            <div className="form-row">
              <label>
                Artist
                <input value={form.artist} onChange={set("artist")} />
              </label>
              <label>
                Distributor
                <select value={form.distributor} onChange={set("distributor")}>
                  {DISTRIBUTORS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="form-row">
              <label>
                Release date
                <input
                  type="date"
                  value={form.releaseDate}
                  onChange={set("releaseDate")}
                />
              </label>
              <label>
                Status
                <select value={form.status} onChange={set("status")}>
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {STATUS_INFO[s].label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="form-row">
              <label>
                UPC
                <input
                  value={form.upc}
                  onChange={set("upc")}
                  placeholder="Assigned by distributor"
                />
              </label>
              <label>
                ISRC
                <input
                  value={form.isrc}
                  onChange={set("isrc")}
                  placeholder="Assigned by distributor"
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                Genre
                <input
                  value={form.genre}
                  onChange={set("genre")}
                  list="genre-list"
                  placeholder="e.g. Brazilian Funk"
                />
                <datalist id="genre-list">
                  {GENRES.map((g) => (
                    <option key={g} value={g} />
                  ))}
                </datalist>
              </label>
              <label>
                Language
                <input
                  value={form.language}
                  onChange={set("language")}
                  placeholder="e.g. English"
                />
              </label>
            </div>
            <div className="form-checks">
              <label>
                <input
                  type="checkbox"
                  checked={form.explicit}
                  onChange={set("explicit")}
                />{" "}
                Explicit
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={form.aiDeclared}
                  onChange={set("aiDeclared")}
                />{" "}
                AI-assisted (declare to the distributor)
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={form.isCover}
                  onChange={set("isCover")}
                />{" "}
                This is a cover
              </label>
            </div>
            {form.isCover && (
              <div className="cover-box">
                <div className="form-row">
                  <label>
                    Original songwriter
                    <input
                      value={form.originalSongwriter}
                      onChange={set("originalSongwriter")}
                      placeholder="e.g. Mitchell Hoogerheide"
                    />
                  </label>
                  <label>
                    Original artist
                    <input
                      value={form.originalArtist}
                      onChange={set("originalArtist")}
                      placeholder="e.g. sma$her"
                    />
                  </label>
                </div>
                <label>
                  Store / territory restrictions
                  <textarea
                    value={form.storeNote}
                    onChange={set("storeNote")}
                    rows={2}
                    placeholder="Which stores carry it, which territories are excluded, and why"
                  />
                </label>
                <p className="hint">
                  A cover needs a declaration (songwriter, C line) and usually
                  ships to fewer stores — check the licence before submitting.
                </p>
              </div>
            )}
            <label>
              Notes
              <textarea
                value={form.notes}
                onChange={set("notes")}
                rows={3}
                placeholder="Anything worth remembering about this release"
              />
            </label>
            <div className="modal-actions">
              <button className="btn primary" type="submit">
                {mode === "add" ? "Add release" : "Save changes"}
              </button>
              <button className="btn" type="button" onClick={onClose}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
