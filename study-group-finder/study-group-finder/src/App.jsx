import { useState, useEffect } from "react";

const SUBJECTS = [
  "Mathematics", "Physics", "Chemistry", "Biology", "History",
  "Literature", "Computer Science", "Economics", "Philosophy", "Psychology",
];

const COLORS = [
  "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7",
  "#DDA0DD", "#98D8C8", "#F7B731", "#A29BFE", "#fd79a8",
];

const initialRooms = [
  {
    id: 1, name: "Calculus Warriors", subject: "Mathematics", host: "Alex M.",
    members: 4, maxMembers: 6, color: "#FF6B6B", active: true, studying: true,
    startTime: Date.now() - 3200000, tags: ["integrals", "exam prep"],
  },
  {
    id: 2, name: "Quantum Café", subject: "Physics", host: "Priya K.",
    members: 2, maxMembers: 4, color: "#4ECDC4", active: true, studying: true,
    startTime: Date.now() - 1800000, tags: ["wave functions", "QM"],
  },
  {
    id: 3, name: "Bio Lab Buddies", subject: "Biology", host: "Jordan T.",
    members: 5, maxMembers: 6, color: "#96CEB4", active: true, studying: true,
    startTime: Date.now() - 5400000, tags: ["genetics", "NEET"],
  },
  {
    id: 4, name: "Code & Coffee", subject: "Computer Science", host: "Sam R.",
    members: 3, maxMembers: 5, color: "#45B7D1", active: true, studying: true,
    startTime: Date.now() - 900000, tags: ["algorithms", "DSA"],
  },
  {
    id: 5, name: "Lit Circle", subject: "Literature", host: "Maya S.",
    members: 1, maxMembers: 4, color: "#DDA0DD", active: false, studying: false,
    startTime: null, tags: ["essays", "analysis"],
  },
];

function useTimer(startTime, active) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (!active || !startTime) return;
    const update = () => setElapsed(Math.floor((Date.now() - startTime) / 1000));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [startTime, active]);
  return elapsed;
}

function formatTime(secs) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

function SessionTimer({ startTime, studying }) {
  const elapsed = useTimer(startTime, studying);
  if (!studying) return <span style={{ color: "#888", fontSize: "0.75rem" }}>Not studying</span>;
  return (
    <span style={{ color: "#4ECDC4", fontSize: "0.78rem", fontFamily: "monospace", fontWeight: 700 }}>
      ⏱ {formatTime(elapsed)}
    </span>
  );
}

function MemberPips({ count, max, color }) {
  return (
    <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
      {Array.from({ length: max }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 10, height: 10, borderRadius: "50%",
            background: i < count ? color : "rgba(255,255,255,0.1)",
            border: `1.5px solid ${color}`,
            transition: "background 0.3s",
          }}
        />
      ))}
      <span style={{ fontSize: "0.72rem", color: "#aaa", marginLeft: 4 }}>{count}/{max}</span>
    </div>
  );
}

function CreateRoomModal({ onClose, onCreate }) {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [maxMembers, setMaxMembers] = useState(4);
  const [tags, setTags] = useState("");

  const handleCreate = () => {
    if (!name.trim()) return;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    onCreate({
      name: name.trim(), subject, maxMembers,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      color,
    });
    onClose();
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)",
      zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{
        background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 20, padding: "2rem", width: 360, maxWidth: "95vw",
      }}>
        <h2 style={{ margin: "0 0 1.5rem", fontFamily: "'Playfair Display', serif", color: "#fff" }}>
          Create a Room
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <input
            placeholder="Room name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />
          <select value={subject} onChange={(e) => setSubject(e.target.value)} style={inputStyle}>
            {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <div>
            <label style={{ color: "#aaa", fontSize: "0.8rem", display: "block", marginBottom: 6 }}>
              Max members: {maxMembers}
            </label>
            <input
              type="range" min={2} max={10} value={maxMembers}
              onChange={(e) => setMaxMembers(Number(e.target.value))}
              style={{ width: "100%" }}
            />
          </div>
          <input
            placeholder="Tags (comma separated)"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            style={inputStyle}
          />
          <div style={{ display: "flex", gap: "0.75rem", marginTop: 8 }}>
            <button onClick={onClose} style={{ ...btnStyle, background: "rgba(255,255,255,0.07)", color: "#aaa", flex: 1 }}>
              Cancel
            </button>
            <button onClick={handleCreate} style={{ ...btnStyle, background: "linear-gradient(135deg, #4ECDC4, #45B7D1)", color: "#0d0d1a", flex: 1 }}>
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsPanel({ rooms, myHours }) {
  const activeRooms = rooms.filter((r) => r.active).length;
  const totalStudents = rooms.reduce((a, r) => a + r.members, 0);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
      {[
        { label: "Active Rooms", value: activeRooms, icon: "📚", color: "#4ECDC4" },
        { label: "Students Online", value: totalStudents, icon: "👥", color: "#FF6B6B" },
        { label: "My Study Hours", value: `${myHours.toFixed(1)}h`, icon: "⏰", color: "#FFEAA7" },
      ].map((stat) => (
        <div key={stat.label} style={{
          background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 16, padding: "1.2rem", textAlign: "center",
        }}>
          <div style={{ fontSize: "1.8rem", marginBottom: 4 }}>{stat.icon}</div>
          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: stat.color, fontFamily: "monospace" }}>
            {stat.value}
          </div>
          <div style={{ fontSize: "0.72rem", color: "#777", marginTop: 4, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function RoomCard({ room, onJoin, onLeave, joined }) {
  const [hovered, setHovered] = useState(false);
  const isFull = room.members >= room.maxMembers;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.025)",
        border: `1px solid ${joined ? room.color + "66" : "rgba(255,255,255,0.08)"}`,
        borderRadius: 18,
        padding: "1.4rem",
        transition: "all 0.25s ease",
        transform: hovered ? "translateY(-2px)" : "none",
        boxShadow: hovered ? `0 8px 32px ${room.color}22` : "none",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Color accent bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: room.color }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, marginTop: 4 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: "1.05rem", color: "#fff", fontFamily: "'Playfair Display', serif" }}>
            {room.name}
          </h3>
          <span style={{ fontSize: "0.72rem", color: room.color, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            {room.subject}
          </span>
        </div>
        <div style={{
          width: 10, height: 10, borderRadius: "50%", marginTop: 4,
          background: room.active ? "#4ECDC4" : "#555",
          boxShadow: room.active ? "0 0 8px #4ECDC4" : "none",
          flexShrink: 0,
        }} />
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: "1rem" }}>
        {room.tags.map((tag) => (
          <span key={tag} style={{
            fontSize: "0.68rem", background: room.color + "22",
            color: room.color, borderRadius: 6, padding: "2px 8px",
          }}>
            {tag}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.9rem" }}>
        <MemberPips count={room.members} max={room.maxMembers} color={room.color} />
        <SessionTimer startTime={room.startTime} studying={room.studying} />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.72rem", color: "#666" }}>Host: {room.host}</span>
        {joined ? (
          <button onClick={() => onLeave(room.id)} style={{ ...btnStyle, background: "rgba(255,107,107,0.15)", color: "#FF6B6B" }}>
            Leave
          </button>
        ) : (
          <button
            onClick={() => !isFull && onJoin(room.id)}
            disabled={isFull}
            style={{
              ...btnStyle,
              background: isFull ? "rgba(255,255,255,0.05)" : room.color + "22",
              color: isFull ? "#555" : room.color,
              cursor: isFull ? "not-allowed" : "pointer",
            }}
          >
            {isFull ? "Full" : "Join"}
          </button>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 10,
  padding: "0.75rem 1rem",
  color: "#fff",
  fontSize: "0.9rem",
  width: "100%",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
};

const btnStyle = {
  border: "none",
  borderRadius: 10,
  padding: "10px 20px",
  fontWeight: 700,
  fontSize: "0.85rem",
  cursor: "pointer",
  transition: "all 0.2s",
  fontFamily: "inherit",
};

export default function StudyGroupFinder() {
  const [rooms, setRooms] = useState(initialRooms);
  const [joinedRooms, setJoinedRooms] = useState(new Set());
  const [showCreate, setShowCreate] = useState(false);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [myStudyStart] = useState(Date.now() - 5400000);
  const myElapsed = useTimer(myStudyStart, true);
  const myHours = myElapsed / 3600;

  const handleJoin = (id) => {
    setJoinedRooms((prev) => new Set([...prev, id]));
    setRooms((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, members: Math.min(r.members + 1, r.maxMembers) } : r
      )
    );
  };

  const handleLeave = (id) => {
    setJoinedRooms((prev) => { const s = new Set(prev); s.delete(id); return s; });
    setRooms((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, members: Math.max(r.members - 1, 0) } : r
      )
    );
  };

  const handleCreate = (data) => {
    const newRoom = {
      id: Date.now(), ...data, host: "You", members: 1,
      active: true, studying: true, startTime: Date.now(),
    };
    setRooms((prev) => [newRoom, ...prev]);
    setJoinedRooms((prev) => new Set([...prev, newRoom.id]));
  };

  const subjects = ["All", ...Array.from(new Set(rooms.map((r) => r.subject)))];
  const filtered = rooms.filter((r) => {
    const matchSubject = filter === "All" || r.subject === filter;
    const matchSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.subject.toLowerCase().includes(search.toLowerCase());
    return matchSubject && matchSearch;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d1a", fontFamily: "'DM Sans', sans-serif", color: "#fff" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet" />

      {/* Ambient background blobs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-20%", left: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, #4ECDC422, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "-20%", right: "-10%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, #FF6B6B11, transparent 70%)" }} />
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto", padding: "2.5rem 1.5rem" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2rem" }}>
          <div>
            <div style={{ fontSize: "0.72rem", color: "#4ECDC4", fontWeight: 700, letterSpacing: "0.12em", marginBottom: 4 }}>
              STUDY TOGETHER
            </div>
            <h1 style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", lineHeight: 1.1 }}>
              Study Group<br />
              <span style={{ background: "linear-gradient(90deg, #4ECDC4, #45B7D1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Finder
              </span>
            </h1>
          </div>
          <button
            onClick={() => setShowCreate(true)}
            style={{ ...btnStyle, background: "linear-gradient(135deg, #4ECDC4, #45B7D1)", color: "#0d0d1a" }}
          >
            + Create Room
          </button>
        </div>

        {/* Stats */}
        <StatsPanel rooms={rooms} myHours={myHours} />

        {/* Search & Filter */}
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
          <input
            placeholder="🔍 Search rooms..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ ...inputStyle, flex: 1, minWidth: 200 }}
          />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {subjects.slice(0, 6).map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                style={{
                  ...btnStyle,
                  padding: "8px 14px",
                  fontSize: "0.75rem",
                  background: filter === s ? "linear-gradient(135deg, #4ECDC4, #45B7D1)" : "rgba(255,255,255,0.05)",
                  color: filter === s ? "#0d0d1a" : "#aaa",
                  border: `1px solid ${filter === s ? "transparent" : "rgba(255,255,255,0.1)"}`,
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Rooms Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", color: "#555", padding: "4rem 2rem" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔭</div>
            <p style={{ margin: 0 }}>No rooms found. Create one!</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
            {filtered.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                onJoin={handleJoin}
                onLeave={handleLeave}
                joined={joinedRooms.has(room.id)}
              />
            ))}
          </div>
        )}

        {/* My Sessions */}
        {joinedRooms.size > 0 && (
          <div style={{ marginTop: "2.5rem", padding: "1.5rem", background: "rgba(78,205,196,0.06)", border: "1px solid rgba(78,205,196,0.2)", borderRadius: 16 }}>
            <h3 style={{ margin: "0 0 1rem", fontFamily: "'Playfair Display', serif", color: "#4ECDC4" }}>
              My Sessions
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {rooms.filter((r) => joinedRooms.has(r.id)).map((r) => (
                <div key={r.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <span style={{ fontWeight: 700, color: r.color }}>{r.name}</span>
                    <span style={{ color: "#666", fontSize: "0.8rem", marginLeft: 10 }}>{r.subject}</span>
                  </div>
                  <SessionTimer startTime={r.startTime} studying={r.studying || true} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showCreate && (
        <CreateRoomModal onClose={() => setShowCreate(false)} onCreate={handleCreate} />
      )}
    </div>
  );
}
