import { useCallback, useEffect, useRef, useState } from "react";
import { Heart, Compass, House, Users, X, MapPin, Sparkles, RotateCw, HeartHandshake } from "lucide-react";
import { getFeed, getMatches, submitSwipe } from "./api";

function Avatar({ profile, className = "" }) {
  return <img className={`avatar ${className}`} src={profile.photo} alt={profile.name}
    onError={e => { e.currentTarget.src = "https://placehold.co/600x800/f0e8e3/7c5d53?text=Profile"; }} />;
}

function ProfileCard({ profile, onSwipe, busy }) {
  const start = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const pointerDown = e => {
    if (busy) return;
    start.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const pointerMove = e => {
    if (!dragging || !start.current) return;
    setOffset({ x: e.clientX - start.current.x, y: (e.clientY - start.current.y) * 0.25 });
  };
  const pointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (offset.x > 105) onSwipe("like");
    else if (offset.x < -105) onSwipe("pass");
    setOffset({ x: 0, y: 0 });
    start.current = null;
  };

  const rotation = offset.x / 22;
  return (
    <div className="card-stage">
      <div className="profile-card" style={{
        transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg)`,
        transition: dragging ? "none" : "transform .28s ease"
      }}
        onPointerDown={pointerDown} onPointerMove={pointerMove}
        onPointerUp={pointerUp} onPointerCancel={pointerUp}>
        <Avatar profile={profile} className="profile-photo" />
        <div className="card-shade" />
        {offset.x > 25 && <div className="swipe-stamp like-stamp">LIKE</div>}
        {offset.x < -25 && <div className="swipe-stamp pass-stamp">PASS</div>}
        <div className="profile-info">
          <div className="name-line"><h2>{profile.name}, {profile.age}</h2><span className="verified">✓</span></div>
          <div className="location"><MapPin size={15} /> {profile.city}</div>
          <p>{profile.bio}</p>
          <div className="interests">{profile.interests.map(item => <span key={item}>{item}</span>)}</div>
        </div>
      </div>
    </div>
  );
}

function MatchDialog({ profile, onClose }) {
  if (!profile) return null;
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="It's a match">
      <div className="match-dialog">
        <button className="icon-button close-modal" onClick={onClose} aria-label="Close"><X /></button>
        <div className="match-spark"><HeartHandshake size={42} /></div>
        <p className="eyebrow">GOOD THINGS HAPPEN</p>
        <h2>It's a match!</h2>
        <p className="muted">You and {profile.name} liked each other.</p>
        <Avatar profile={profile} className="match-avatar" />
        <h3>{profile.name}, {profile.age}</h3>
        <button className="primary-button full" onClick={onClose}>Keep discovering</button>
      </div>
    </div>
  );
}

function Discover({ onMatched }) {
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const loadFeed = useCallback(async () => {
    setLoading(true);
    setError("");
    try { setFeed(await getFeed()); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadFeed(); }, [loadFeed]);

  const swipe = async action => {
    if (!feed.length || busy) return;
    setBusy(true);
    setError("");
    const current = feed[0];
    try {
      const result = await submitSwipe(current.id, action);
      setFeed(old => old.filter(p => p.id !== current.id));
      if (result.match && result.matchedProfile) onMatched(result.matchedProfile);
    } catch (e) {
      setError(e.message);
      if (e.message.toLowerCase().includes("already swiped")) {
        setFeed(old => old.filter(p => p.id !== current.id));
      }
    } finally { setBusy(false); }
  };

  if (loading) return <div className="center-state"><div className="loader" /><p>Finding people for you...</p></div>;
  if (error && feed.length === 0) return <div className="center-state"><p className="error">{error}</p><button className="secondary-button" onClick={loadFeed}><RotateCw size={16}/> Try again</button></div>;

  return (
    <section className="discover-content">
      <div className="section-heading">
        <div><p className="eyebrow">YOUR NEXT HELLO</p><h1>Discover</h1><p className="muted">A little curiosity can go a long way.</p></div>
        <span className="count-pill">{feed.length} left</span>
      </div>
      {error && <p className="inline-error">{error}</p>}
      {feed.length > 0 ? <>
        <ProfileCard profile={feed[0]} onSwipe={swipe} busy={busy} />
        <div className="swipe-actions">
          <button className="action-button pass-action" disabled={busy} onClick={() => swipe("pass")} aria-label="Pass"><X size={28}/></button>
          <button className="action-button like-action" disabled={busy} onClick={() => swipe("like")} aria-label="Like"><Heart size={27} fill="currentColor"/></button>
        </div>
        <p className="swipe-hint">Drag right to like · Drag left to pass</p>
      </> : <div className="empty-state">
        <div className="empty-icon"><Sparkles size={34}/></div>
        <h2>You're all caught up</h2>
        <p className="muted">You've discovered everyone available for now. Check back soon for new faces.</p>
        <button className="secondary-button" onClick={loadFeed}><RotateCw size={16}/> Refresh feed</button>
      </div>}
    </section>
  );
}

function Matches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMatches().then(setMatches).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, []);

  return <section className="page-content">
    <div className="section-heading"><div><p className="eyebrow">THE FEEL-GOOD PART</p><h1>Your matches</h1><p className="muted">People who liked you back, and you liked too.</p></div></div>
    {loading ? <div className="center-state"><div className="loader"/></div> :
      error ? <p className="error">{error}</p> :
      matches.length ? <div className="matches-grid">{matches.map(profile =>
        <article className="match-card" key={profile.id}>
          <Avatar profile={profile} className="match-photo"/>
          <div className="match-card-info"><h3>{profile.name}, {profile.age}</h3><p><MapPin size={13}/> {profile.city}</p><span>{profile.interests.slice(0,2).join(" · ")}</span></div>
          <Heart size={18} className="match-heart" fill="currentColor"/>
        </article>
      )}</div> :
      <div className="empty-state matches-empty"><div className="empty-icon"><Heart size={32}/></div><h2>No matches yet</h2><p className="muted">When you and someone else like each other, you'll find them here.</p></div>
    }
  </section>;
}

export default function App() {
  const [tab, setTab] = useState("discover");
  const [matched, setMatched] = useState(null);

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" onClick={e => {e.preventDefault();setTab("home");}}><span className="brand-mark"><Heart size={19} fill="currentColor"/></span> coy<span className="brand-dot">.</span></a>
      <span className="demo-label">DISCOVER DEMO</span>
    </header>
    <main className="main-area">
      {tab === "home" ? <section className="home-placeholder"><div className="empty-icon"><House size={32}/></div><h1>Home</h1><p className="muted">Your Home tab placeholder.</p><button className="primary-button" onClick={() => setTab("discover")}>Explore Discover</button></section> :
        tab === "discover" ? <Discover onMatched={setMatched}/> : <Matches/>}
    </main>
    <nav className="bottom-nav" aria-label="Main navigation">
      <button className={tab === "home" ? "nav-item active" : "nav-item"} onClick={() => setTab("home")}><House size={20}/><span>Home</span></button>
      <button className={tab === "discover" ? "nav-item active" : "nav-item"} onClick={() => setTab("discover")}><Compass size={20}/><span>Discover</span></button>
      <button className={tab === "matches" ? "nav-item active" : "nav-item"} onClick={() => setTab("matches")}><Users size={20}/><span>Matches</span></button>
    </nav>
    <MatchDialog profile={matched} onClose={() => setMatched(null)}/>
  </div>;
}
