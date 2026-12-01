import { useEffect, useRef, useState } from "react";

type IconName =
  | "home"
  | "pin"
  | "shield"
  | "users"
  | "settings"
  | "user"
  | "battery"
  | "signal"
  | "phone"
  | "route"
  | "bell"
  | "plus"
  | "check"
  | "arrow"
  | "menu"
  | "x"
  | "play"
  | "clock";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-5"/></>,
    users: <><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7M17 4a4 4 0 0 1 0 8M18 14c3 .4 5 3 5 6"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a2 2 0 0 0 .4 2.2l.1.1-2.6 2.6-.1-.1a2 2 0 0 0-2.2-.4 2 2 0 0 0-1.2 1.8V22h-3.6v-.8A2 2 0 0 0 9 19.4a2 2 0 0 0-2.2.4l-.1.1-2.6-2.6.1-.1A2 2 0 0 0 4.6 15a2 2 0 0 0-1.8-1.2H2v-3.6h.8A2 2 0 0 0 4.6 9a2 2 0 0 0-.4-2.2l-.1-.1 2.6-2.6.1.1A2 2 0 0 0 9 4.6a2 2 0 0 0 1.2-1.8V2h3.6v.8A2 2 0 0 0 15 4.6a2 2 0 0 0 2.2-.4l.1-.1 2.6 2.6-.1.1a2 2 0 0 0-.4 2.2 2 2 0 0 0 1.8 1.2h.8v3.6h-.8A2 2 0 0 0 19.4 15Z"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 22c0-5 3.6-8 8-8s8 3 8 8"/></>,
    battery: <><rect x="2" y="6" width="18" height="12" rx="2"/><path d="M22 10v4M5 9h11v6H5z"/></>,
    signal: <><path d="M4 19v1M8 15v5M12 11v9M16 7v13M20 3v17"/></>,
    phone: <path d="M6.6 2h3l1.5 5-2.2 1.6a16 16 0 0 0 6.5 6.5L17 13l5 1.5v3c0 2.5-2 4.5-4.5 4.5C9 22 2 15 2 6.5 2 4 4 2 6.6 2Z"/>,
    route: <><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h3c3 0 3-4 0-4H9c-3 0-3-4 0-4h6c3 0 3-4 3-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    x: <><path d="m6 6 12 12M18 6 6 18"/></>,
    play: <path d="m9 6 9 6-9 6Z"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const steps = [
  ["Worn quietly", "Aarya clips Schutz to her clothing before leaving for school."],
  ["Intentional press", "She presses and holds the physical SOS button."],
  ["Signal initiated", "Schutz begins a simulated emergency alert sequence."],
  ["Parent notified", "The connected Parent App receives the alert."],
  ["Location shared", "Her guardian sees the latest simulated location and responds."],
  ["Help acknowledged", "Aarya knows that someone she trusts is responding."],
];

const appNav: { id: AppScreen; label: string; icon: IconName }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "location", label: "Location", icon: "pin" },
  { id: "zones", label: "Safe zones", icon: "shield" },
  { id: "alerts", label: "SOS alerts", icon: "bell" },
  { id: "contacts", label: "Contacts", icon: "users" },
  { id: "settings", label: "Device", icon: "settings" },
  { id: "profile", label: "Profile", icon: "user" },
];

type AppScreen = "home" | "location" | "zones" | "alerts" | "contacts" | "settings" | "profile";
type Contact = { name: string; relation: string; priority: number };

function MapVisual({ moved = false, zones = true }: { moved?: boolean; zones?: boolean }) {
  return (
    <div className="map">
      <div className="road road-a"/><div className="road road-b"/><div className="road road-c"/>
      {zones && <><div className="geofence home-zone"/><span className="zone-label">Home</span></>}
      <div className={`map-pin ${moved ? "moved" : ""}`}><span>M</span></div>
      <div className="map-caption"><span className="live-dot"/> SIMULATED LOCATION</div>
    </div>
  );
}

function Toggle({ on, setOn }: { on: boolean; setOn: (v: boolean) => void }) {
  return <button className={`toggle ${on ? "on" : ""}`} onClick={() => setOn(!on)} aria-label={on ? "Disable notification" : "Enable notification"}><span/></button>;
}

function ParentApp() {
  const [screen, setScreen] = useState<AppScreen>("home");
  const [moved, setMoved] = useState(false);
  const [zones, setZones] = useState([
    { name: "Home", detail: "Oak Avenue · 150 m", enabled: true },
    { name: "School", detail: "Westfield School · 200 m", enabled: true },
    { name: "Tuition", detail: "Baker Street · 100 m", enabled: false },
  ]);
  const [contacts, setContacts] = useState<Contact[]>([
    { name: "Daniel Carter", relation: "Dad", priority: 1 },
    { name: "Helen Carter", relation: "Grandmother", priority: 2 },
  ]);
  const [addMode, setAddMode] = useState<"zone" | "contact" | null>(null);
  const [notice, setNotice] = useState("");
  const [preferences, setPreferences] = useState([true, true, false]);

  const flash = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2200);
  };
  const toggleZone = (index: number) => setZones(zones.map((zone, i) => i === index ? { ...zone, enabled: !zone.enabled } : zone));

  function Header({ eyebrow, title }: { eyebrow: string; title: string }) {
    return <div className="app-heading"><div><p className="app-eyebrow">{eyebrow}</p><h3>{title}</h3></div><button className="avatar" onClick={() => setScreen("profile")}>MC</button></div>;
  }

  const quickStats = <div className="stats-row">
    <div><Icon name="signal"/><span><b>Connected</b><small>Device online</small></span></div>
    <div><Icon name="battery"/><span><b>82%</b><small>4 days est.</small></span></div>
    <div><Icon name="clock"/><span><b>Now</b><small>Updated</small></span></div>
  </div>;

  let content: React.ReactNode;
  if (screen === "home") content = <>
    <Header eyebrow="MONDAY, 24 JUNE" title="Good afternoon, Aarya"/>
    <div className="sim-label">Prototype · simulated information</div>
    <div className="child-strip"><div className="child-avatar">A</div><div><b>Aarya Carter</b><small>Schutz One · with Aarya</small></div><span className="status-pill">All okay</span></div>
    {quickStats}
    <div className="app-grid">
      <section className="app-card map-card"><div className="card-title"><span><small>LAST KNOWN LOCATION</small><b>Westfield School</b></span><button onClick={() => setScreen("location")}>View live <Icon name="arrow" size={15}/></button></div><MapVisual moved={moved}/><p className="location-line"><Icon name="shield" size={17}/> Inside School safe zone · updated just now</p></section>
      <section className="app-card activity-card"><div className="card-title"><span><small>TODAY</small><b>Recent activity</b></span></div><ul className="timeline"><li><i/><span><b>Arrived at School</b><small>08:42 · Safe zone entry</small></span></li><li><i/><span><b>Device connected</b><small>07:58 · Home</small></span></li><li><i/><span><b>Left Home</b><small>07:54 · Safe zone exit</small></span></li></ul></section>
    </div>
    <div className="sos-history" onClick={() => setScreen("alerts")}><span className="sos-icon">SOS</span><span><b>No active alerts</b><small>View SOS history and response status</small></span><Icon name="arrow"/></div>
  </>;
  else if (screen === "location") content = <>
    <Header eyebrow="LIVE LOCATION" title="Aarya's location"/>
    <div className="sim-label">Simulation only · not connected to GPS</div>
    <section className="app-card live-map"><MapVisual moved={moved}/><button className="recenter" onClick={() => { setMoved(!moved); flash("Simulated location updated"); }}><Icon name="pin" size={18}/> {moved ? "Recenter" : "Move simulation"}</button></section>
    {quickStats}
    <section className="app-card"><div className="card-title"><span><small>LOCATION HISTORY</small><b>Today</b></span><span className="accuracy">Accuracy ±12 m</span></div><ul className="history-list"><li><i/><b>Westfield School</b><span>08:42 – now</span></li><li><i/><b>Travelling</b><span>07:54 – 08:42</span></li><li><i/><b>Home</b><span>Until 07:54</span></li></ul></section>
  </>;
  else if (screen === "zones") content = <>
    <Header eyebrow="PLACES" title="Safe zones"/>
    <p className="app-intro">Receive a simulated notification when Aarya enters or leaves a trusted place.</p>
    <section className="app-card zone-map"><MapVisual/><button className="recenter"><Icon name="plus" size={18}/> Map view</button></section>
    <div className="section-row"><b>Trusted places</b><button onClick={() => setAddMode("zone")}><Icon name="plus" size={16}/> Add zone</button></div>
    <div className="zone-list">{zones.map((zone, i) => <div className="zone-item" key={zone.name}><span className="zone-symbol"><Icon name={i === 0 ? "home" : "pin"}/></span><span><b>{zone.name}</b><small>{zone.detail}<br/>Notify on entry and exit</small></span><Toggle on={zone.enabled} setOn={() => toggleZone(i)}/></div>)}</div>
  </>;
  else if (screen === "alerts") content = <>
    <Header eyebrow="EMERGENCY" title="SOS alerts"/>
    <div className="sim-label">Demonstration only · no emergency services contacted</div>
    <section className="alert-demo"><div className="alert-top"><span className="sos-icon">SOS</span><span><small>SIMULATED ALERT</small><b>Aarya activated SOS</b><em>Today, 15:42 · delivered</em></span></div><MapVisual/><p><Icon name="pin" size={17}/> Last known: 18 Brook Lane, Westfield</p><div className="response-actions"><button onClick={() => flash("Simulated call action") }><Icon name="phone"/> Call Aarya</button><button onClick={() => flash("Daniel notified") }><Icon name="users"/> Guardian</button><button onClick={() => flash("Directions previewed") }><Icon name="route"/> Directions</button></div><button className="acknowledge" onClick={() => flash("Alert marked as acknowledged")}><Icon name="check"/> Acknowledge alert</button></section>
    <div className="section-row"><b>Previous simulations</b></div>
    <div className="history-alert"><span>12 JUN</span><div><b>Test alert · acknowledged</b><small>Home · 18:05 · response in 42 sec</small></div><Icon name="arrow"/></div>
  </>;
  else if (screen === "contacts") content = <>
    <Header eyebrow="YOUR CIRCLE" title="Trusted contacts"/>
    <p className="app-intro">These people receive simulated SOS notifications in priority order.</p>
    <div className="section-row"><b>{contacts.length} contacts</b><button onClick={() => setAddMode("contact")}><Icon name="plus" size={16}/> Add contact</button></div>
    <div className="contact-list">{contacts.map((contact, i) => <div className="contact-item" key={`${contact.name}-${i}`}><div className="contact-avatar">{contact.name.split(" ").map(n => n[0]).join("")}</div><span><b>{contact.name}</b><small>{contact.relation} · Priority {contact.priority}<br/>Receives SOS notifications</small></span><div><button onClick={() => flash(`${contact.name} set as priority 1`)}>Edit</button><button className="remove" onClick={() => setContacts(contacts.filter((_, n) => n !== i))}>Remove</button></div></div>)}</div>
    <div className="privacy-note"><Icon name="shield"/><span><b>Private by design</b><small>Only authorised guardians should have access to a child's location.</small></span></div>
  </>;
  else if (screen === "settings") content = <>
    <Header eyebrow="SCHUTZ ONE" title="Device settings"/>
    <div className="device-hero"><div className="mini-device"/><div><span className="status-pill">Connected</span><h4>Aarya's Schutz</h4><p>Last synchronised just now</p></div></div>
    {quickStats}
    <section className="settings-list"><h4>Notifications & permissions</h4>{["Low battery reminder", "Connectivity reminder", "Location permissions"].map((item, i) => <div key={item}><span><b>{item}</b><small>{i === 2 ? "Allowed while using app" : "Notify the parent app"}</small></span><Toggle on={preferences[i]} setOn={(value) => setPreferences(preferences.map((p, n) => n === i ? value : p))}/></div>)}</section>
    <button className="troubleshoot" onClick={() => flash("Connection check complete · all okay")}><Icon name="settings"/> Run basic connection check <Icon name="arrow"/></button>
  </>;
  else content = <>
    <Header eyebrow="CHILD PROFILE" title="Aarya Carter"/>
    <div className="profile-hero"><div className="large-avatar">A</div><h4>Aarya Carter</h4><p>Age group 10–12</p><button onClick={() => flash("Profile editing enabled")}>Edit profile</button></div>
    <section className="profile-details"><div><small>CONNECTED DEVICE</small><b>Schutz One · SZ-0142</b></div><div><small>EMERGENCY SETUP</small><b>{contacts.length} trusted contacts</b></div><div><small>LEARNING PROGRESS</small><b>4 of 8 lessons completed</b></div><div className="progress"><span style={{ width: "50%" }}/></div></section>
  </>;

  return (
    <div className="parent-app">
      <aside><a className="app-logo" href="#top">schutz<span>parent</span></a><p>PROTOTYPE</p><nav>{appNav.map(item => <button key={item.id} className={screen === item.id ? "active" : ""} onClick={() => setScreen(item.id)}><Icon name={item.icon}/><span>{item.label}</span>{item.id === "alerts" && <i>1</i>}</button>)}</nav><div className="secure"><Icon name="shield"/><span><b>Protected access</b><small>Simulated app environment</small></span></div></aside>
      <main>{content}</main>
      <nav className="bottom-nav">{appNav.slice(0, 5).map(item => <button key={item.id} className={screen === item.id ? "active" : ""} onClick={() => setScreen(item.id)}><Icon name={item.icon}/><span>{item.label.replace("Safe ", "")}</span></button>)}</nav>
      {notice && <div className="toast"><Icon name="check"/>{notice}</div>}
      {addMode && <div className="modal-backdrop" onClick={() => setAddMode(null)}><form className="mini-modal" onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); if (addMode === "zone") setZones([...zones, { name: String(data.get("name")), detail: "New trusted place · 150 m", enabled: true }]); else setContacts([...contacts, { name: String(data.get("name")), relation: String(data.get("relation")), priority: contacts.length + 1 }]); setAddMode(null); flash(`${addMode === "zone" ? "Safe zone" : "Contact"} added`); }} onClick={e => e.stopPropagation()}><button type="button" className="modal-close" onClick={() => setAddMode(null)}><Icon name="x"/></button><small>NEW {addMode.toUpperCase()}</small><h3>Add {addMode === "zone" ? "a trusted place" : "trusted contact"}</h3><label>Name<input required name="name" placeholder={addMode === "zone" ? "e.g. Library" : "Full name"}/></label>{addMode === "contact" && <label>Relationship<input required name="relation" placeholder="e.g. Aunt"/></label>}<button className="primary" type="submit">Add {addMode}</button></form></div>}
    </div>
  );
}

function SOSDemo() {
  const [state, setState] = useState(0);
  const [progress, setProgress] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const states = ["Everyday mode", "Button pressed", "Alert sending", "Alert delivered", "Parent responding", "Help acknowledged"];
  const startHold = () => {
    if (state > 1) return;
    setState(1); setProgress(0);
    let p = 0;
    timer.current = window.setInterval(() => {
      p += 4; setProgress(p);
      if (p >= 100) {
        window.clearInterval(timer.current);
        setState(2);
        window.setTimeout(() => setState(3), 1200);
      }
    }, 45);
  };
  const cancelHold = () => {
    if (timer.current) window.clearInterval(timer.current);
    if (progress < 100 && state === 1) { setState(0); setProgress(0); }
  };
  useEffect(() => () => window.clearInterval(timer.current), []);
  return (
    <div className="sos-experience">
      <div className="state-track">{states.map((s, i) => <button key={s} className={state === i ? "active" : state > i ? "done" : ""} onClick={() => setState(i)}><i>{state > i ? "✓" : i + 1}</i><span>{s}</span></button>)}</div>
      <div className="sos-split">
        <div className="device-side"><div className="demo-label">CHILD'S DEVICE · SIMULATION</div><div className={`wearable ${state >= 2 ? "activated" : ""}`}><span className="device-hole"/><button onPointerDown={startHold} onPointerUp={cancelHold} onPointerLeave={cancelHold} onContextMenu={e => e.preventDefault()}><span>SOS</span><i style={{ "--progress": `${progress * 3.6}deg` } as React.CSSProperties}/></button></div><h3>{state === 0 ? "Ready when it matters." : states[state]}</h3><p>{state === 0 ? "Press and hold the centre for 3 seconds to begin the demonstration." : state === 1 ? `Keep holding · ${Math.ceil((100 - progress) / 34)} seconds` : state < 4 ? "The wearable confirms that the simulated signal has been sent." : "A trusted person has seen the alert and is responding."}</p>{state === 1 && <button className="cancel" onClick={() => { cancelHold(); setState(0); }}>Cancel activation</button>}</div>
        <div className={`phone-side state-${state}`}><div className="phone"><div className="phone-bar"><span>9:41</span><i/></div>{state < 2 ? <div className="phone-calm"><span className="schutz-mark">schutz</span><div className="calm-icon"><Icon name="shield" size={32}/></div><h4>Aarya is all okay</h4><p>Device connected · location updated now</p><MapVisual/></div> : <div className="incoming"><div className="incoming-head"><span className="sos-icon">SOS</span><div><small>{state === 2 ? "SENDING…" : "EMERGENCY ALERT"}</small><h4>Aarya needs you</h4><p>Activated at 15:42</p></div></div><MapVisual/><div className="alert-address"><Icon name="pin"/><span><b>18 Brook Lane, Westfield</b><small>Last known location · ±12 m</small></span></div><div className="phone-actions"><button onClick={() => setState(4)}><Icon name="phone"/><span>Respond</span></button><button onClick={() => setState(4)}><Icon name="route"/><span>Directions</span></button></div>{state === 4 && <button className="acknowledge" onClick={() => setState(5)}>Let Aarya know help is coming</button>}{state === 5 && <div className="help-confirmed"><Icon name="check"/><b>Help acknowledged</b></div>}</div>}</div><p className="prototype-note">Interactive prototype · no real call, GPS, or notification is used</p></div>
      </div>
    </div>
  );
}

function LearningHub() {
  const [age, setAge] = useState("10–12");
  const [lesson, setLesson] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const lessons = ["Trusted adults", "When I feel lost", "Using my Schutz", "Body boundaries"];
  return <div className="learning-inner"><div className="learning-copy"><p className="eyebrow">SCHUTZ & ME</p><h2>Brave, aware,<br/>never afraid.</h2><p>Short, positive lessons help children build confidence and recognise what to do when something doesn't feel right.</p><div className="age-tabs">{["7–9", "10–12", "13–15"].map(a => <button className={age === a ? "active" : ""} onClick={() => { setAge(a); setAnswer(null); }} key={a}>{a} years</button>)}</div><div className="puppy"><div className="ear left"/><div className="ear right"/><div className="face"><i/><i/><span/></div><div className="scarf">S</div></div></div><div className="lesson-panel"><div className="lesson-top"><span><small>YOUR PROGRESS</small><b>4 of 8 lessons</b></span><div className="progress"><i style={{ width: "50%" }}/></div><em>2 badges</em></div><div className="lesson-list">{lessons.map((l, i) => <button className={lesson === i ? "active" : ""} onClick={() => { setLesson(i); setAnswer(null); }} key={l}><span>{i < 2 ? "✓" : i + 1}</span>{l}<Icon name="arrow"/></button>)}</div><div className="quiz-card"><small>MINI QUIZ · {age} YEARS</small><h4>{lesson === 0 ? "Who is a trusted adult?" : lesson === 1 ? "What should you do if you feel lost?" : lesson === 2 ? "How do you activate Schutz?" : "What should you do when a touch feels wrong?"}</h4>{["Someone my family and I know", "Any person I meet"].map((a, i) => <button key={a} onClick={() => setAnswer(i)} className={answer === i ? (i === 0 ? "correct" : "wrong") : ""}>{a}{answer === i && <span>{i === 0 ? "That's right!" : "Try again"}</span>}</button>)}</div></div></div>;
}

function App() {
  const [menu, setMenu] = useState(false);
  const [wear, setWear] = useState<"Pendant" | "Clip">("Pendant");
  const [step, setStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [film, setFilm] = useState(false);
  const [waitSuccess, setWaitSuccess] = useState(false);
  const faqs = [
    ["How does Schutz work?", "Schutz is designed around a physical SOS button, GPS-based location and a connected parent application. This website demonstrates the intended experience; hardware capabilities remain subject to validation."],
    ["What happens when a child presses SOS?", "A deliberate press is intended to initiate an alert to authorised guardians, who can view the latest available location and respond in the Parent App."],
    ["Can parents see the child's location?", "The proposed Parent App displays GPS-based location to authorised guardians only. Location shown throughout this prototype is simulated."],
    ["How does the device attach to clothing?", "The supplied product concept supports a detachable pin-style base as well as a pendant chain."],
    ["Who receives emergency alerts?", "Only trusted contacts configured by an authorised parent or guardian should receive an alert."],
    ["What happens if connectivity is lost?", "The app concept clearly displays connection status and last update time. Final offline behaviour depends on validated hardware and network architecture."],
    ["How is children's data protected?", "Location and profile information should be limited to authorised guardians, with clear permissions and secure access controls."],
  ];
  return (
    <div id="top">
      <header className="site-header"><a className="brand" href="#top">schutz</a><nav className={menu ? "open" : ""}>{[["Device","device"],["How it works","how"],["Parent App","app"],["Live demo","demo"],["For children","children"],["Privacy","technology"],["FAQ","faq"]].map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}<a className="nav-cta" href="#waitlist">Join waitlist</a></nav><button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle menu"><Icon name={menu ? "x" : "menu"}/></button></header>

      <main>
        <section className="hero"><div className="hero-copy"><p className="eyebrow">PRE-LAUNCH PRODUCT EXPERIENCE · AGES 7–15</p><h1>Quiet protection.<br/><span>More freedom.</span></h1><p className="hero-intro">A little device designed to make a big difference. Schutz helps children explore independently while keeping the people who care about them connected.</p><div className="hero-actions"><a className="primary" href="#device">Explore Schutz <Icon name="arrow"/></a><a className="secondary" href="#app">Discover the Parent App</a><button className="text-button" onClick={() => setFilm(true)}><span><Icon name="play" size={17}/></span> Watch introduction</button></div></div><div className="hero-product"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-device"><span/><b>schutz</b></div><div className="floating-note note-one"><Icon name="shield"/><span><b>Connected reassurance</b><small>Designed for everyday confidence</small></span></div><div className="floating-note note-two"><span className="live-dot"/><span><b>Child-led SOS</b><small>Deliberate physical activation</small></span></div><p>PRODUCT VISUAL BASED ON SUPPLIED REFERENCE</p></div></section>

        <section className="intro"><p className="eyebrow">A SMALLER DEVICE. A BIGGER SENSE OF FREEDOM.</p><h2>Made for childhood.<br/>Designed for reassurance.</h2><div className="benefits">{[["01","Discreet design","A small circular form that feels like an everyday accessory, not a security gadget."],["02","Instant SOS","A deliberate physical button gives a child a quiet way to ask for help."],["03","Connected reassurance","A parent experience built around clear status, latest location and trusted response."]].map(item => <article key={item[0]}><span>{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p></article>)}</div></section>

        <section id="device" className="device-section"><div className="section-heading"><div><p className="eyebrow">EXPLORE THE DEVICE</p><h2>Beautifully discreet.<br/>Purposefully simple.</h2></div><p>Designed to move between pendant and pin-style wearing options without changing the product's quiet, familiar character.</p></div><div className="device-showcase"><div className="reference-frame"><img src="/schutz-product.png" alt="Supplied Schutz product reference showing the circular wearable and attachment options"/><button className="hotspot hot-one" title="Physical SOS button"><span>+</span><em>Physical SOS button</em></button><button className="hotspot hot-two" title="Pendant opening"><span>+</span><em>Pendant opening</em></button></div><div className="wear-panel"><div className="wear-tabs"><button className={wear === "Pendant" ? "active" : ""} onClick={() => setWear("Pendant")}>Pendant</button><button className={wear === "Clip" ? "active" : ""} onClick={() => setWear("Clip")}>Clothing pin</button></div><p className="eyebrow">WEAR IT YOUR WAY</p><h3>{wear === "Pendant" ? "A quiet everyday pendant." : "Secure, subtle and easy to move."}</h3><p>{wear === "Pendant" ? "Threaded onto a simple chain, Schutz sits close and comfortably as a minimal everyday accessory." : "The detachable base is designed to fasten Schutz discreetly to clothing and switch when needed."}</p><dl><div><dt>Form</dt><dd>Circular, discreet wearable</dd></div><div><dt>Activation</dt><dd>Physical SOS control</dd></div><div><dt>Location</dt><dd>GPS-based concept</dd></div><div><dt>Companion</dt><dd>Schutz Parent App</dd></div></dl><small>Dimensions and final specifications shown in the supplied reference remain subject to product validation.</small></div></div>
        <div className="button-story"><div className="button-closeup"><div className="mini-device"/><span>Press + hold</span></div><div><p className="eyebrow">ONE DELIBERATE ACTION</p><h3>Help without drawing attention.</h3><p>The physical control is designed around a considered press-and-hold interaction, helping reduce accidental activation while remaining simple to remember.</p><a href="#demo">Try the SOS simulation <Icon name="arrow"/></a></div></div></section>

        <section id="how" className="how-section"><div className="section-heading light"><div><p className="eyebrow">HOW SCHUTZ WORKS</p><h2>One small action.<br/>A connected response.</h2></div><p>Choose a step to follow the intended journey from a child's device to their trusted adult.</p></div><div className="journey"><div className="journey-visual"><div className={`journey-device step-${step}`}><span/><b>{step + 1}</b></div><div className="signal-line"><i style={{ width: `${(step / 5) * 100}%` }}/></div><div className="journey-phone"><span>schutz</span><Icon name={step < 3 ? "shield" : step < 5 ? "bell" : "check"} size={36}/><b>{step < 3 ? "Connected" : step < 5 ? "Alert received" : "Help is coming"}</b></div></div><div className="journey-steps">{steps.map((item, i) => <button className={step === i ? "active" : ""} onClick={() => setStep(i)} key={item[0]}><span>{String(i + 1).padStart(2, "0")}</span><div><b>{item[0]}</b>{step === i && <p>{item[1]}</p>}</div><Icon name="arrow"/></button>)}</div></div></section>

        <section id="app" className="app-section"><div className="section-heading"><div><p className="eyebrow">THE SCHUTZ PARENT APP</p><h2>Clarity, especially<br/>when it matters.</h2></div><p>A functional front-end prototype built to show an intuitive parent experience. Every location, device state and alert below is simulated.</p></div><ParentApp/></section>

        <section id="demo" className="demo-section"><div className="section-heading"><div><p className="eyebrow">INTERACTIVE SOS EXPERIENCE</p><h2>See the whole<br/>journey unfold.</h2></div><p>Press and hold the wearable to experience both sides of a simulated SOS alert. No hardware or emergency services are connected.</p></div><SOSDemo/></section>

        <section id="children" className="learning-section"><LearningHub/></section>

        <section id="technology" className="technology-section"><div className="section-heading"><div><p className="eyebrow">TECHNOLOGY & PRIVACY</p><h2>Useful technology.<br/>Careful boundaries.</h2></div><p>Schutz is a product concept in development. We communicate proposed behaviour clearly and avoid claiming capabilities before validation.</p></div><div className="tech-layout"><div className="tech-list">{[["pin","GPS-based location","Latest available location and update time, visible to authorised guardians."],["bell","SOS activation","A physical, child-led action intended to start an emergency alert."],["signal","Device-to-app communication","Clear connectivity, delivery and acknowledgement states."],["battery","Battery monitoring","Simple status and low-battery reminder concepts for parents."]].map(([icon,title,text]) => <article key={title}><Icon name={icon as IconName}/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="privacy-card"><Icon name="shield" size={42}/><p className="eyebrow">CHILD DATA BELONGS IN TRUSTED HANDS</p><h3>Private by design, clear by default.</h3><p>A child's location should only be available to authorised guardians. Permissions, trusted contacts and data access must be explicit and reviewable.</p><ul><li><Icon name="check"/> Authorised guardian access only</li><li><Icon name="check"/> Clear permissions and status</li><li><Icon name="check"/> No real child data in this prototype</li></ul><small>Any future audio feature would be proposed only and subject to hardware, legal and safeguarding validation.</small></div></div></section>

        <section id="faq" className="faq-section"><div><p className="eyebrow">QUESTIONS, ANSWERED</p><h2>Good to know.</h2><p>Transparent answers for a product designed around trust.</p></div><div className="faq-list">{faqs.map((faq,i) => <article className={openFaq === i ? "open" : ""} key={faq[0]}><button onClick={() => setOpenFaq(openFaq === i ? -1 : i)}><span>{faq[0]}</span><i>{openFaq === i ? "−" : "+"}</i></button>{openFaq === i && <p>{faq[1]}</p>}</article>)}</div></section>

        <section id="waitlist" className="waitlist"><div><p className="eyebrow">BE PART OF WHAT'S NEXT</p><h2>More freedom<br/>starts here.</h2><p>Join the Schutz pre-launch list for thoughtful product updates and early experience invitations.</p></div>{waitSuccess ? <div className="success-message"><span><Icon name="check" size={32}/></span><h3>You're on the list.</h3><p>Thank you for your interest in Schutz. This prototype has not stored your details.</p><button onClick={() => setWaitSuccess(false)}>Add another response</button></div> : <form onSubmit={e => { e.preventDefault(); if (e.currentTarget.reportValidity()) setWaitSuccess(true); }}><label>Parent or guardian's full name<input required name="name" placeholder="Your full name"/></label><label>Email address<input required type="email" name="email" placeholder="you@example.com"/></label><label>Child's age group<select required defaultValue=""><option value="" disabled>Select an age group</option><option>7–9 years</option><option>10–12 years</option><option>13–15 years</option></select></label><label className="consent"><input required type="checkbox"/> <span>I understand this is a pre-launch prototype and agree to receive product updates.</span></label><button className="primary" type="submit">Join the waitlist <Icon name="arrow"/></button><small>Prototype form only · information is not submitted or stored.</small></form>}</section>
      </main>

      <footer><a className="brand" href="#top">schutz</a><p>Quiet protection. More freedom.</p><div><a href="#technology">Privacy</a><a href="#faq">FAQ</a><a href="#waitlist">Waitlist</a></div><small>© 2025 Schutz. Pre-launch product experience.</small></footer>

      {film && <div className="modal-backdrop" onClick={() => setFilm(false)}><div className="film-modal" onClick={e => e.stopPropagation()}><button onClick={() => setFilm(false)}><Icon name="x"/></button><div className="film-visual"><div className="hero-device"><span/><b>schutz</b></div><Icon name="play" size={34}/></div><p className="eyebrow">INTRODUCTION FILM</p><h3>Quiet protection.<br/>More freedom.</h3><p>Film placeholder using the supplied product reference. No external media has been added.</p></div></div>}
    </div>
  );
}

export default App;
