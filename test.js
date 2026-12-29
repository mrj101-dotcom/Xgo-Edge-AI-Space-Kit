"use strict";
/* Xgo Edge AI Space Kit v1000.0 — thorough local tests. Run: node test.js */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = __dirname;
let pass = 0, fail = 0;
const failures = [];
function ok(cond, name) {
  if (cond) { pass++; } else { fail++; failures.push(name); console.log("FAIL: " + name); }
}
function has(text, needle, name) { ok(text.includes(needle), name + " (missing: " + needle + ")"); }
function lacks(text, needle, name) { ok(!text.includes(needle), name + " (found forbidden: " + needle + ")"); }

/* --- Exactly 9 files --- */
const expected = ["index.html","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js","icon.webp"];
const actual = fs.readdirSync(dir).filter(f => fs.statSync(path.join(dir, f)).isFile()).sort();
ok(actual.length === 9, "exactly 9 files in project folder, got " + actual.length + ": " + actual.join(","));
expected.forEach(f => ok(actual.includes(f), "file present: " + f));
expected.forEach(f => ok(fs.statSync(path.join(dir, f)).size > 100, "file non-trivial size: " + f));

const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
const license = fs.readFileSync(path.join(dir, "LICENSE"), "utf8");
const owners = fs.readFileSync(path.join(dir, "CODEOWNERS"), "utf8");
const contrib = fs.readFileSync(path.join(dir, "CONTRIBUTING.md"), "utf8");
const branch = fs.readFileSync(path.join(dir, "BRANCH-PROTECTION.md"), "utf8");
const conduct = fs.readFileSync(path.join(dir, "CODE_OF_CONDUCT.md"), "utf8");

/* --- Identity, version, price, honesty --- */
["Xgo Edge AI Space Kit","v1000.0","A$20/month","Joel Garland","Simulation","education",
 "not</b> connected to any real spacecraft","Not a real AI model","Offline / local only",
 "Onboard processing","data-filtering simulator","noise vs discovery","bandwidth",
 "Radiation-hardened","priority queue","Export JSON"].forEach(s =>
  has(html, s, "index mentions " + s));
has(readme, "v1000.0", "README version");
has(readme, "A$20/month", "README price");
has(readme, "simulation and education", "README honest limits");
has(readme, "node test.js", "README test instructions");
has(license, "All Rights Reserved", "LICENSE all rights reserved");
has(license, "Joel Garland / Xgo", "LICENSE owner Joel Garland/Xgo");
has(owners, "@moelzy", "CODEOWNERS moelzy");
has(contrib, "Ask first", "CONTRIBUTING ask-first");
has(contrib, "pull request only", "CONTRIBUTING PR-only");
has(contrib, "moelzy merges", "CONTRIBUTING moelzy merges");
has(branch, "Require a pull request", "BRANCH-PROTECTION PR required");
has(branch, "moelzy performs every merge", "BRANCH-PROTECTION moelzy merges");
has(conduct, "Code of Conduct", "CODE_OF_CONDUCT present");
has(conduct, "ask first", "CODE_OF_CONDUCT ask first");

/* --- Offline / local only: no external anything --- */
const ext = "http" + "://", exts = "http" + "s://";
const htmlNoPayment = html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g, "");
[ext, exts, "<script src", "<link rel=\"stylesheet\"", "@import", "url(", "fetch" + "(", "XMLHttpRequest",
 "WebSocket", "sendBeacon", "src=\"//", "href=\"//"].forEach(s =>
  lacks(htmlNoPayment, s, "index offline except Stripe/PayPal subscription, no " + s));
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok((html.match(/<script>/g) || []).length === 1, "exactly one inline script block");
ok((html.match(/<style>/g) || []).length === 1, "exactly one inline style block");
lacks(readme.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g, ""), exts, "README has no external links except Stripe/PayPal subscription");

/* --- Layout: left scrolling icon rail, phone-first dark terminal --- */
has(html, 'class="rail"', "left icon rail present");
has(html, "position:fixed;left:0", "rail fixed to left");
has(html, "overflow-y:auto", "rail scrolls vertically");
has(html, "margin-left:64px", "main offset for rail");
has(html, 'name="viewport"', "phone viewport meta");
has(html, "ui-monospace", "dark terminal monospace font");
has(html, "--bg:#050a08", "dark terminal background");
has(html, "@media(min-width:640px)", "responsive widening for larger screens");

/* --- Sections + nav --- */
const sections = ["overview","stream","filter","bandwidth","chip","queue","export","help"];
sections.forEach(s => {
  has(html, 'id="sec-' + s + '"', "section exists: " + s);
  has(html, 'data-section="' + s + '"', "nav button for: " + s);
});
ok((html.match(/class="navBtn/g) || []).length === 8, "8 nav rail buttons");
has(html, "function switchSection", "switchSection function");
has(html, "switchSection(b.getAttribute", "nav buttons wired to switchSection");

/* --- Every control exists --- */
const ids = ["btnGoStream","btnQuickBurst","btnStream","btnStep","btnBurst","btnReset","speedSel",
 "statTotal","statDisc","statNoise","statMB","keptMeter","meterLabel","packetList","packetEmpty",
 "sensRange","sensVal","filterVerdict","btnRescore","btnFilterBurst","fKept","fDropped","fKeptMB","fSavedPct",
 "bwTotal","bwRate","bwFiltered","btnCalc","btnUseLive","bwResult","bwKept","bwSaved","bwTimeAll","bwTimeKept","bwTimeSaved",
 "chipTitle","chipBody","chipPoints",
 "btnProcessNext","btnSortQueue","btnClearQueue","qCount","qMB","qSent","qSentMB","qStatus","queueList","queueEmpty",
 "btnExport","btnPreview","btnCopy","exportStatus","exportOut",
 "btnHelpStream","btnHelpReset","ovTotal","ovDisc","ovFiltered","ovSaved","ovStatus"];
ids.forEach(id => has(html, 'id="' + id + '"', "control exists: #" + id));

/* --- Every button is wired --- */
const wired = ["btnGoStream","btnHelpStream","btnQuickBurst","btnStream","btnStep","btnBurst","btnFilterBurst",
 "btnReset","btnHelpReset","btnRescore","btnCalc","btnUseLive","btnProcessNext","btnSortQueue","btnClearQueue",
 "btnPreview","btnCopy","btnExport"];
wired.forEach(id => has(html, '$("' + id + '").addEventListener("click"', "button wired: " + id));
["filterBtn","presetBtn","bwPreset","chipBtn","navBtn"].forEach(cls => {
  ok(html.includes('querySelectorAll(".' + cls + '")'), "button group wired: ." + cls);
});
has(html, "pktToggle", "per-packet keep/noise toggle wired");
has(html, "qPromote", "queue promote wired");
has(html, "qDrop", "queue drop wired");
has(html, '$("sensRange").addEventListener("input"', "sensitivity slider wired");
has(html, '$("speedSel").addEventListener("change"', "speed select wired");
ok((html.match(/<button/g) || []).length >= 30, "at least 30 buttons in markup, got " + (html.match(/<button/g) || []).length);
ok(!/<button(?![^>]*type="button")/.test(html), "every button has type=button");

/* --- Core logic present --- */
["function makePacket","function scoreOf","function totals","function rebuildQueue","function addPackets",
 "function rescore","function render","function renderPackets","function renderQueue","function setStreaming",
 "function resetAll","function calcBandwidth","function showChip","function buildExport","function previewExport",
 "function fmtHours","function fmtMB","function clamp"].forEach(fn => has(html, fn, "logic: " + fn));
has(html, "novelty * 0.6 + p.signal * 0.4 - p.noise * 0.35", "scoring formula coefficients");
has(html, "threshold: 55", "default threshold 55");
has(html, "setInterval", "stream timer");
has(html, "clearInterval", "stream pause clears timer");
has(html, "createObjectURL", "JSON download via blob URL");
has(html, "xgo-edge-ai-space-kit-session.json", "export filename");
has(html, "navigator.clipboard", "copy JSON support");
has(html, "JSON.stringify(buildExport(), null, 2)", "export pretty JSON");

/* --- Chip explainer topics --- */
["radiation","ecc","redundancy","power","tradeoff"].forEach(k => {
  has(html, 'data-chip="' + k + '"', "chip topic button: " + k);
  has(html, k + ": { title:", "chip topic content: " + k);
});
["bit flips","Error-correcting code","triple modular redundancy","solar panels","Trade-offs"].forEach(s =>
  has(html, s, "chip explainer covers: " + s));

/* --- Presets & examples --- */
[35,55,75].forEach(n => has(html, 'data-threshold="' + n + '"', "threshold preset " + n));
["Small satellite","Space telescope","Planetary rover"].forEach(s => has(html, s, "bandwidth example: " + s));
["star-tracker","spectrometer","thermal-cam","magnetometer"].forEach(s => has(html, s, "simulated source: " + s));
["cosmic ray streak","spectral spike","flare candidate"].forEach(s => has(html, s, "simulated label: " + s));

/* --- Script parses --- */
const script = html.split("<script>")[1].split("</script>")[0];
let parsed = true;
try { new vm.Script(script); } catch (e) { parsed = false; console.log(e.message); }
ok(parsed, "inline script parses without syntax errors");
ok(script.length > 6000, "inline script is substantial (" + script.length + " chars)");

/* --- Scoring maths (replicated formula) --- */
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const score = p => Math.round(clamp(p.novelty * 0.6 + p.signal * 0.4 - p.noise * 0.35, 0, 100));
ok(score({novelty:100, signal:100, noise:0}) === 100, "perfect packet scores 100");
ok(score({novelty:0, signal:0, noise:100}) === 0, "pure noise scores 0");
ok(score({novelty:50, signal:50, noise:50}) === 33, "mid packet scores 33 (30+20-17.5)");
ok(score({novelty:90, signal:80, noise:10}) === 83, "strong discovery scores 83 (54+32-3.5)");
ok(score({novelty:90, signal:80, noise:10}) >= 55, "strong discovery kept at threshold 55");
ok(score({novelty:10, signal:20, noise:80}) < 55, "weak noisy packet filtered at 55");

/* --- Bandwidth maths (replicated) --- */
function bw(totalGB, rate, filtered) {
  const kept = totalGB * (1 - filtered / 100);
  return { kept, saved: totalGB - kept,
    hoursAll: totalGB * 8000 / rate / 3600, hoursKept: kept * 8000 / rate / 3600 };
}
let r = bw(50, 2, 85);
ok(Math.abs(r.kept - 7.5) < 1e-9, "50GB at 85% filtered keeps 7.5GB");
ok(Math.abs(r.saved - 42.5) < 1e-9, "50GB at 85% filtered saves 42.5GB");
ok(r.hoursKept < r.hoursAll, "filtering reduces send time");
ok(Math.abs((r.hoursAll - r.hoursKept) / r.hoursAll - 0.85) < 1e-9, "time saved fraction equals filter %");
r = bw(200, 8, 92);
ok(Math.abs(r.kept - 16) < 1e-9, "rover example keeps 16GB of 200GB");
ok(bw(10, 1, 0).kept === 10, "0% filtered keeps everything");
ok(bw(10, 1, 100).kept === 0, "100% filtered keeps nothing");

/* --- Priority queue ordering (replicated sort) --- */
const q = [{id:"a",score:60},{id:"b",score:95},{id:"c",score:72}].sort((x,y) => y.score - x.score);
ok(q.map(p => p.id).join("") === "bca", "queue sorts highest score first");
has(html, "sort(function(a,b){ return b.score - a.score; })", "queue sort in app code");

/* --- Accessibility basics --- */
has(html, 'aria-label="Xgo Edge AI Space Kit sections"', "rail aria-label");
ok((html.match(/aria-pressed/g) || []).length >= 8, "toggle buttons expose aria-pressed");
has(html, 'for="sensRange"', "slider has label");
has(html, 'for="exportOut"', "export textarea has label");
has(html, ":focus-visible", "visible keyboard focus style");

/* --- 3D pop-out icon rail buttons --- */
has(html, '3D pop-out icon rail buttons', "3D rail marker");
has(html, 'perspective:520px', "3D rail perspective");
has(html, 'transform-style:preserve-3d', "3D rail preserve-3d");
has(html, '@keyframes railPopIn', "3D rail pop-in animation");
has(html, '@media(hover:hover) and (pointer:fine)', "3D rail hover only on fine pointers");
has(html, '.rail button:active', "3D rail press animation");
has(html, '.rail button.on,.rail button.active', "3D rail selected pop");
has(html, 'touch-action:manipulation', "3D rail phone tap");
has(html, '@media(prefers-reduced-motion:reduce){.rail button', "3D rail reduced motion");


/* --- Animated realistic 3D hero (spec v1000.0) --- */
has(html,'id="heroCanvas"',"hero canvas present");
has(html,'class="hero3d"',"hero figure present");
has(html,"Stylised simulation","hero labelled stylised simulation");
has(html,"requestAnimationFrame","hero animated with rAF");
has(html,"now-last<33","hero fps capped ~30");
has(html,"Math.min(window.devicePixelRatio||1,1.5)","hero DPR capped");
has(html,"visibilitychange","hero pauses when hidden");
has(html,"IntersectionObserver","hero pauses off-screen");
has(html,'matchMedia("(prefers-reduced-motion: reduce)")',"hero reduced-motion checked");
has(html,"reduced-motion: static visual remains","hero static frame under reduced motion");
has(html,"@media(prefers-reduced-motion:reduce){.hero3d","hero reduced-motion CSS");
has(html,"min-height:52px","rail tap targets >=48px on phone");
ok(!/<img[^>]+src="https?:/i.test(html),"hero uses no external images");
has(html,"DISCOVERY","hero discovery stream visual");
has(html,"NOISE","hero noise filtering visual");
has(html,"no real spacecraft data","hero honest limit caption");
ok((html.match(/class="ico"/g)||[]).length>=8,"rail icons wrapped for 3D depth");

/* --- Hero zoom: pinch / wheel / buttons / drag pan / reset --- */
has(html,'class="heroControls"',"hero zoom controls present");
["in","out","reset"].forEach(z=>has(html,'data-zoom="'+z+'"',"zoom button "+z));
["Zoom in","Zoom out","Reset view"].forEach(s=>has(html,'aria-label="'+s+'"',"zoom aria "+s));
has(html,"touch-action:none","hero touch-action none for pinch/drag");
has(html,'addEventListener("wheel"',"hero mouse wheel zoom");
has(html,"{passive:false}","hero wheel preventDefault");
has(html,'addEventListener("pointerdown"',"hero pointerdown");
has(html,'addEventListener("pointermove"',"hero pointermove drag/pinch");
has(html,'addEventListener("pointerup"',"hero pointerup");
has(html,"pinch zoom","hero pinch zoom");
has(html,"drag pan","hero drag pan");
has(html,"function zoomAt(","hero zoomAt point zoom");
has(html,"function resetView(","hero reset view");
has(html,"function clampPan(","hero pan clamped");
has(html,"view.s+=(target.s-view.s)","hero smooth zoom transform lerp");
has(html,"Math.min(4,target.s*factor)","hero zoom max 4x clamped");
has(html,"Pinch, scroll or use","hero zoom hint in caption");

/* spacey cosmic icon buttons */
has(html,"Spacey cosmic icon buttons","spacey: Spacey cosmic icon buttons");
has(html,"nebula","spacey: nebula");
has(html,"orbit ring","spacey: orbit ring");
has(html,"starTwinkle","spacey: starTwinkle");
has(html,"orbitRing","spacey: orbitRing");
has(html,"radial-gradient(1.5px","spacey: radial-gradient(1.5px");

/* readable font pass */
has(html,"Readable font pass","font: Readable font pass");
has(html,"font-size:15.5px","font: font-size:15.5px");
has(html,"line-height:1.55","font: line-height:1.55");
has(html,"letter-spacing:.015em","font: letter-spacing:.015em");
has(html,"font-size:11.5px","font: font-size:11.5px");
has(html,"font-weight:500","font: font-weight:500");
has(html,"font-size:15px","font: font-size:15px");
has(html,"color:#f8fbff","font: color:#f8fbff");
has(html,"font-weight:700","font: font-weight:700");
console.log("\nXgo Edge AI Space Kit v1000.0 tests: " + pass + " passed, " + fail + " failed, " + (pass + fail) + " total.");
if (fail) { console.log("Failures:\n- " + failures.join("\n- ")); process.exit(1); }

/* Xgo style + picture guide */
;(()=>{const _h=require("fs").readFileSync(__dirname+"/index.html","utf8");const _ok=(c,m)=>{if(!c){console.error("FAIL style: "+m);process.exitCode=1;throw new Error(m);}};
_ok(_h.includes("xgo-watermark"),"watermark");_ok(_h.includes("data:image/webp;base64,"),"embedded icon");_ok(_h.includes("xgo-diagram"),"diagram");_ok(_h.includes("How it works — picture guide"),"picture guide");_ok(_h.includes("Receive data")&&_h.includes("Send home"),"diagram steps");_ok(_h.includes("font-size:15.5px"),"smaller clearer font");})();
console.log("All tests passed.");
