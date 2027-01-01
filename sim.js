// The phone you can tap through: pictures of MyCrew's real screens, with buttons laid over them.
// Every spot is [left, top, width, height, where it goes, what it's called] in the app's own points (the screen is 440 wide).
(function () {
  var S = {
    home:   { t: "home", bar: "home", s: [[14,64,44,46,"me","your profile"],[236,64,42,46,"plus","mycrew+"],[290,64,44,46,"bell","activity"],[336,64,40,46,"dms","messages"],[380,64,46,46,"friends","friends"],[14,392,412,146,"status","change your status"],[30,672,78,182,"them","maya's profile"],[27,985,392,282,"drop","this week's drop"],[222,1200,190,56,"make","make the drop a plan"],[27,1378,312,356,"crew","friday crew"],[266,1662,60,62,"chat","friday crew's chat"],[330,1320,98,40,"crews","all crews"],[26,1838,394,242,"plan","bowl-o-rama"],[342,1782,84,40,"next","up next"],[26,2186,394,264,"mem","crew memories"]] },
    drop:   { t: "weekly drop", bar: "drop", s: [[286,706,66,108,"them","maya's profile"]] },
    next:   { t: "up next", bar: "next", s: [[372,82,48,48,"make","make a plan"],[20,1802,400,218,"plan","bowl-o-rama"]] },
    crews:  { t: "crews", bar: "crews", s: [[18,196,406,350,"crew","friday crew"],[30,552,382,50,"chat","friday crew's chat"],[328,66,50,56,"dms","messages"],[18,695,406,158,"crewp1","squad up"],[18,865,406,158,"crewp2","lake gang"],[18,1035,406,158,"crewp3","hoopers"]] },
    crew:   { t: "friday crew", bar: "chat", s: [[20,60,46,48,"BACK","back"],[20,212,400,216,"plan","bowl-o-rama"],[20,440,400,64,"lobby","join the open game"],[134,520,72,92,"make","make a plan"],[234,520,72,92,"vote","start a vote"],[334,520,72,92,"games","games"],[72,638,44,54,"them","maya's profile"],[20,988,400,262,"mem","crew memories"]] },
    chat:   { t: "friday crew's chat", s: [[120,58,200,50,"crew","friday crew's page"],[0,172,440,58,"lobby","join the open game"],[0,232,440,50,"plan","bowl-o-rama"]] },
    plan:   { t: "bowl-o-rama", s: [[74,570,64,92,"them","maya's profile"]] },
    mem:    { t: "crew memories", s: [] },
    games:  { t: "games", s: [[20,88,400,168,"lobby","join the open game"]] },
    lobby:  { t: "a game about to start", s: [[378,64,50,50,"BACK","close"],[20,382,96,32,"how1","how to play sketchy"]] },
    me:     { t: "your profile", s: [[304,58,44,44,"settings","settings"],[352,58,60,44,"plus","mycrew+"],[330,420,76,36,"status","change your status"],[20,1136,150,172,"crew","friday crew"],[182,1136,150,172,"crewp1","squad up"]] },
    them:   { t: "maya's profile", s: [[18,646,272,56,"make","make a plan with maya"],[18,1174,136,124,"crew","friday crew"],[162,1174,136,124,"crewp1","squad up"],[306,1174,120,124,"crewp2","lake gang"]] },
    settings:{ t: "settings", s: [[20,1684,400,54,"plus","mycrew+"]] },
    plus:   { t: "mycrew+", bar: "plus", s: [] },
    status: { t: "your status", s: [[128,784,292,56,"BACK","post it"]] },
    bell:   { t: "activity", s: [[346,64,78,42,"BACK","done"],[20,290,400,76,"plan","sam is going to bowl-o-rama"],[20,366,400,76,"mem","maya added 3 photos"],[20,440,400,64,"chat","jake started a vote"]] },
    dms:    { t: "messages", s: [] },
    create: { t: "create", s: [[380,84,42,42,"BACK","close"],[14,160,412,96,"make","plan"],[14,270,412,96,"vote","vote"],[14,492,412,96,"games","game"]] },
    friends:{ t: "friends", s: [[16,884,280,66,"them","maya's profile"]] },
    vote:   { t: "start a vote", s: [[372,84,46,46,"BACK","close"]] },
    make:   { t: "make a plan", s: [[368,84,46,46,"BACK","close"],[24,850,394,64,"BACK","send it to the crew"]] },
    crewp1: { t: "squad up", s: [[20,64,46,46,"BACK","back"],[126,440,72,92,"make","make a plan"],[232,440,72,92,"vote","start a vote"],[332,440,72,92,"games","games"]] },
    crewp2: { t: "lake gang", s: [[20,64,46,46,"BACK","back"],[126,440,72,92,"make","make a plan"],[232,440,72,92,"vote","start a vote"],[332,440,72,92,"games","games"]] },
    crewp3: { t: "hoopers", s: [[20,64,46,46,"BACK","back"],[126,440,72,92,"make","make a plan"],[232,440,72,92,"vote","start a vote"],[332,440,72,92,"games","games"]] }
  };
  ["sketchy","pass it fast","liar liar","who's faking?","same brain","light it up","bluff it","go find it","most likely to","tug of war","who wrote that?","say it in emoji","act it out","lost in drawing","read my mind","brain fight","quick draw","quick trivia"].forEach(function (n, i) {
    S["how" + (i + 1)] = { t: "how to play " + n, sheet: 1, s: [[24,812,392,62,"BACK","got it"]] };
    S.games.s.push([i % 2 ? 226 : 20, 410 + 115.6 * Math.floor(i / 2), 194, 108, "how" + (i + 1), n]);
  });
  var tabs = { home: 1, drop: 1, next: 1, crews: 1 }, sheets = { create: 1, status: 1, bell: 1, make: 1, vote: 1, plus: 1, lobby: 1 };
  var glass = document.getElementById("glass"), back = document.getElementById("back"), hint = document.getElementById("hint"), say = document.getElementById("say"), sim = document.getElementById("sim");
  var stack = [], spots = {};

  function hot(h, W, H) {
    var b = document.createElement("button"); b.type = "button"; b.className = "hot"; b.dataset.go = h[4]; b.setAttribute("aria-label", h[5]);
    b.style.cssText = "left:" + h[0] / W * 100 + "%;top:" + h[1] / H * 100 + "%;width:" + h[2] / W * 100 + "%;height:" + h[3] / H * 100 + "%";
    return b;
  }
  function pic(src, alt, w, h) { var i = new Image(); i.alt = alt; if (w) { i.width = w; i.height = h; } i.src = "app/" + src + ".jpg"; i.draggable = false; return i; }
  function bar(kind) {
    var d = document.createElement("div"), H; d.className = "bar bar-" + kind;
    if (kind === "chat") {
      d.appendChild(pic("bar-crew", "")); var t = pic("tab-crew", ""); t.className = "tab"; d.appendChild(t);
      d.appendChild(hot([0, 0, 440, 100, "chat", "open the crew chat"], 440, 130));
    } else if (kind === "plus") {
      d.appendChild(pic("bar-plus", ""));
    } else {
      H = 274 / 3; d.appendChild(pic("bar-" + kind, ""));
      [["home", 12], ["drop", 96], ["next", 262], ["crews", 346]].forEach(function (x) { var b = hot([x[1], 0, 82, 56, x[0], S[x[0]].t], 440, H); if (x[0] === kind) b.setAttribute("aria-current", "page"); d.appendChild(b); });
      var p = hot([190.3, -13.7, 60, 60, "create", "make something"], 440, H); p.classList.add("tile"); p.appendChild(pic("plus-tile", "")); d.appendChild(p);
    }
    return d;
  }
  function draw(id, how) {
    var p = S[id], pg = document.createElement("div"), l = document.createElement("div"), im = pic(id, "MyCrew: " + p.t);
    pg.className = "pg " + how; pg.tabIndex = 0; pg.setAttribute("role", "group"); pg.setAttribute("aria-label", p.t);
    l.className = "long"; l.appendChild(im); pg.appendChild(l);
    function place() { var H = 440 * im.naturalHeight / im.naturalWidth; p.s.forEach(function (h) { l.appendChild(hot(h, 440, H)); }); pg.scrollTop = spots[id] || 0; }
    if (im.complete && im.naturalWidth) place(); else im.onload = place;
    pg.addEventListener("scroll", function () { spots[id] = pg.scrollTop; }, { passive: true });
    var old = glass.querySelectorAll(".pg, .bar"), b = p.bar && bar(p.bar);
    if (p.bar) l.classList.add("has-" + (tabs[id] ? "tabs" : p.bar));
    glass.appendChild(pg); if (b) glass.appendChild(b);
    setTimeout(function () { old.forEach(function (o) { o.remove(); }); }, 370);
    old.forEach(function (o) { o.inert = true; });
    back.disabled = stack.length < 2;
    say.textContent = p.t;
    document.querySelectorAll("#stops button").forEach(function (s) { if (s.dataset.go === id) s.setAttribute("aria-current", "true"); else s.removeAttribute("aria-current"); });
    return pg;
  }
  function go(id, focus) {
    var how, pg, now = stack[stack.length - 1];
    if (id === "BACK") { if (stack.length < 2) { stack = ["home"]; } else stack.pop(); id = stack[stack.length - 1]; how = "pop"; }
    else if (id === now) { how = "fade"; }
    else { how = tabs[id] ? "fade" : sheets[id] ? "up" : S[id].sheet ? "fade" : "push"; if (tabs[id]) stack = id === "home" ? [] : ["home"]; spots[id] = 0; stack.push(id); if (stack.length > 30) stack.splice(1, 1); }
    pg = draw(id, how); if (focus) pg.focus({ preventScroll: true });
  }
  glass.addEventListener("click", function (e) {
    var b = e.target.closest(".hot");
    if (b) return go(b.dataset.go, e.detail === 0);
    glass.classList.add("flash"); setTimeout(function () { glass.classList.remove("flash"); }, 700);   // tapped something that doesn't lead anywhere: show what does
  });
  back.addEventListener("click", function () { go("BACK"); });
  hint.addEventListener("click", function () { var on = glass.classList.toggle("show"); hint.setAttribute("aria-pressed", on); });
  document.getElementById("stops").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    stack = ["home"]; if (b.dataset.go === "home") stack = []; go(b.dataset.go);
    var r = sim.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight + 200) sim.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  });
  go("home");
})();
