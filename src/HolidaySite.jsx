import React from "react";

const css = `
.hs{font-family:"Segoe UI",Arial,sans-serif;color:#fff;background:#0c2a5e;min-height:100vh}
.hs a{color:inherit;text-decoration:none}
.hs ul{list-style:none;margin:0;padding:0}

/* HERO */
.hero{position:relative;min-height:480px;overflow:hidden;
  background:linear-gradient(180deg,#2a8fd8 0%,#6cc4ee 35%,#f7c35a 62%,#f08a2c 72%,#3a5aa8 73%,#1c3f86 100%)}
.hero .sun{position:absolute;left:30%;top:42%;width:340px;height:340px;border-radius:50%;
  background:radial-gradient(circle,#fff6c4 0%,#ffd86b 35%,rgba(255,200,80,0) 70%);transform:translate(-50%,-50%)}
.hero .palm{position:absolute;left:3%;bottom:0;width:260px;height:360px}
.nav{position:relative;display:flex;justify-content:flex-end;gap:14px;padding:22px 36px;font-size:11px}
.nav li+li:before{content:"|";margin-right:14px;opacity:.7}
.logo{position:absolute;left:34px;top:26px;font:italic 700 30px/1 Georgia,serif;text-shadow:0 2px 4px rgba(0,0,0,.3)}
.hero-copy{position:relative;margin:60px 0 0 44%;max-width:420px}
.hero-copy h1{font-weight:300;font-size:34px;line-height:1.15;margin:0 0 14px}
.hero-copy p{font-size:10px;line-height:1.5;opacity:.9;margin:0 0 18px}
.btn{display:inline-block;border:1px solid #fff;border-radius:12px;padding:4px 18px;font-size:11px;
  background:#1c5aa8;cursor:pointer;color:#fff}
.btn:hover,.btn:focus-visible{background:#fff;color:#1c5aa8;outline:none}
.arrow{position:absolute;top:50%;font-size:28px;opacity:.8;background:none;border:0;color:#fff;cursor:pointer}
.arrow.l{left:36%}.arrow.r{right:8%}

/* BODY */
.body{display:grid;grid-template-columns:200px 1fr 300px;gap:24px;padding:28px 24px;
  background:linear-gradient(180deg,#1c3f86,#0c2a5e)}
.side li{font-size:17px;font-weight:300;padding:8px 0}
.side li:hover{text-decoration:underline;cursor:pointer}
.news{margin-top:28px;border-top:1px solid rgba(255,255,255,.3);padding-top:14px}
.news h4{margin:0 0 6px;font-size:13px}
.news p,.card p,.offer p{font-size:9px;line-height:1.55;opacity:.85;margin:0}
.offer{display:grid;grid-template-columns:200px 1fr;gap:20px;align-items:center}
.globe{width:180px;height:180px;border-radius:50%;
  background:radial-gradient(circle at 35% 30%,#7fd0ff,#1f6fc6 45%,#0a2a6e 80%);
  box-shadow:0 18px 30px rgba(0,0,0,.5),inset -12px -12px 30px rgba(0,0,0,.45)}
.offer h2{font-weight:300;font-size:26px;line-height:1.1;margin:0 0 12px}
.offer p{margin-bottom:10px}
.mini{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:26px}
.mini div{display:flex;gap:10px}
.mini .ico{font-size:26px}
.mini h5{margin:0 0 4px;font-size:12px}
.cards{display:flex;flex-direction:column;gap:18px}
.card{display:flex;gap:12px;align-items:flex-start;border-top:1px solid rgba(255,255,255,.3);padding-top:12px}
.card:first-child{border-top:0;padding-top:0}
.thumb{flex:none;width:50px;height:50px;border:2px solid #f2dcc0;background:#e9a24a;
  display:grid;place-items:center;font-size:26px}
.card h5{margin:0 0 4px;font-size:12px}
.card .btn{margin-top:8px;font-size:8px;padding:2px 10px}

/* FOOTER */
.foot{text-align:center;font-size:9px;padding:18px;background:#0a2150}
.foot ul{display:flex;justify-content:center;gap:14px;margin-bottom:6px}
.foot li+li:before{content:"|";margin-right:14px;opacity:.7}

@media(max-width:820px){
  .body{grid-template-columns:1fr}
  .hero-copy{margin:90px 20px 0}
  .arrow{display:none}
  .offer{grid-template-columns:1fr;justify-items:center;text-align:center}
}
`;

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

const links = ["About Us", "Services", "Solutions", "Support", "Contacts"];
const sideMenu = ["about us", "news", "services", "support", "contact"];

function Palm() {
  return (
    <svg className="palm" viewBox="0 0 260 360" aria-hidden="true">
      <path d="M120 360 C124 260 132 190 150 120" stroke="#2a1a14" strokeWidth="9" fill="none" />
      {[[-80, -10], [-60, -50], [-20, -70], [30, -60], [70, -20], [80, 20]].map(([dx, dy], i) => (
        <path
          key={i}
          d={`M150 120 Q${150 + dx / 2} ${120 + dy - 30} ${150 + dx} ${120 + dy + 40}`}
          stroke="#2a1a14"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
        />
      ))}
    </svg>
  );
}

export default function HolidaySite() {
  return (
    <div className="hs">
      <style>{css}</style>

      {/* HERO */}
      <header className="hero">
        <div className="sun" />
        <Palm />
        <div className="logo">your<br />site</div>
        <ul className="nav">
          {links.map((l) => (
            <li key={l}><a href="#">{l}</a></li>
          ))}
        </ul>
        <button className="arrow l" aria-label="Previous">‹</button>
        <button className="arrow r" aria-label="Next">›</button>
        <div className="hero-copy">
          <h1>it’s your<br />HOLIDAY!</h1>
          <p>{LOREM}</p>
          <a className="btn" href="#">take a tour</a>
        </div>
      </header>

      {/* BODY */}
      <main className="body">
        <aside>
          <ul className="side">
            {sideMenu.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {[1, 2].map((n) => (
            <div className="news" key={n}>
              <h4>news</h4>
              <p>{LOREM}</p>
            </div>
          ))}
        </aside>

        <section>
          <div className="offer">
            <div className="globe" role="img" aria-label="Globe" />
            <div>
              <h2>our<br />OFFERING</h2>
              <p>{LOREM}</p>
              <p>{LOREM}</p>
            </div>
          </div>
          <div className="mini">
            {[["✉", "sample text"], ["🕒", "sample text"]].map(([ico, t], i) => (
              <div key={i}>
                <span className="ico">{ico}</span>
                <div>
                  <h5>{t}</h5>
                  <p>{LOREM.slice(0, 120)}</p>
                  <a className="btn" href="#" style={{ fontSize: 8, padding: "2px 10px", marginTop: 8 }}>take a tour</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="cards">
          {[1, 2, 3].map((n) => (
            <article className="card" key={n}>
              <div className="thumb">🕺</div>
              <div>
                <h5>sampuhuhule text</h5>
                <p>{LOREM.slice(0, 130)}</p>
                <a className="btn" href="#">take a tour</a>
              </div>
            </article>
          ))}
        </aside>
      </main>

      {/* FOOTER */}
      <footer className="foot">
        <ul>
          {links.map((l) => (
            <li key={l}><a href="#">{l}</a></li>
          ))}
        </ul>
        Copyright © 2010
      </footer>
    </div>
  );
}