/* ============================================================
   Christmas overlay - WizeBot SCREEN overlay animation
   One script, four looks. Pick the look per command by changing
   DEFAULT_MODE below (or have a JS command pass extraData.mode):
     hohoho    = Claus sleigh flyby, candy cane / snowflake / ornament trail, "HO HO HO"
     slay      = same sleigh, shades on the reindeer, "SLAY" plate + big drop
     snow      = a snowfall burst
     blizzard  = a heavy, windy, darker snowstorm (the snowpile page fills the pile near the top)
     snowball  = a snowball splats on the screen with the viewer's name
   Self-contained: no outside files. The Claus head picture is inside this file.
   ============================================================ */
(function () {

var DEFAULT_MODE = window.XM_MODE || "hohoho";   // hohoho | slay | snow | blizzard | snowball | ornament | canes | tree | treeall | treeclear | plow
var VOLUME       = 0.55;       // 0 to 1 for the built-in sounds
var CLAUS_IMG    = "data:image/webp;base64,UklGRvAKAABXRUJQVlA4WAoAAAAwAAAAVwAAVwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIUwIAAA2QRNu2aUc7xkfZtm3rj/TKtm3btm3btm3bim07ufvcQjMiJgD/yoeAdqHaMbgi4XoHWO7qJRCJGqxwYfBdnXRHcq+t3KuP7iWTZb/k/GFdVO+G5Ke3d9XF3//Ujd80cTNFmXwjhNn1SEyzRWchBhre1TAECodaSylfYB/UhkFmsVY1ofh1kIybblD+JkCC/TUQNs2zIZAu/WJQLu7R/BzbBrDuP7SbrCmNed6hc1QB4DXvH/GcifvZ5MM8YyKpsOH8XprK4E6f+Q2J4zSwT/m9lmMO+Nf0odgHXZcXEWBSl72Kqwj1I/M5pIOGy+8LhYbNmZ5By+Z5Fki2a3Am1TJZINqh87pUewZdl36mK+9lbYqKKmZ4kFo+y57scpJU1HQ/tYA35UtfgFGM4rsWbANcDDLKfAhSAKAZkGmtjN5HXdUA2NlexmQ7aNoDmv4cTLBKxhN/dYujRQT1hHoHiIwJI/h/+LSgQVNrG2fVlMYLfpBgosDO9nyHwTl5Kt8CEoGzbDS19hv0POsb9DzOBjou+BF/17vNuroO7gjfTDTs3zZOZfkcTIYz6aqQPPFn++yQnSOoJ+jfFLKhuAP+cROdGDbuFgDLBYKNLyDx7rCb6r5Dprd7UWVS3zxpoyksq1leUz6Wh6rSp/soA9jQQ9GgQXM2CBm6WBGwOgv6uUoI6rlLlW1DLAgqLcD686OmigA4F3g27uotsu55GoBzVp1zV68QlVoTAN4p+ec/Z3H0BHeuk/kzhjIYXAaD3nCy62eCrKsgsErfkR7qLkFk7Sf+yQEAVlA4IKYGAABwHgCdASpYAFgAPm0wkUakIyGhLjQLMIANiWINt4WuNl8kWxdpyMTX39Q3iQdKLzAfsf/o/Zu9Kf+q9LrqQ/QA6XPysM0v/gHaf32+LH0RJ7pi8Te+na/3irLHE1pUJo3kV+svYG/XfrMoi/0J4seN/iv0xnC9jo0Ir5GZpSzttArhjdeVnKkJQG8PpXs9bhBxavdfU4kShr+To/vCiDTI58bpDh8orlU1T5gYJGqsm5C7WKOqvX84q5l99As+r13MTv6XxFDkKD1WsXMRu6061ennBLETWTu0GUih57H/s04jwjruq9bGCCytVWPoHpfMw0CLguT5nNx85MAA/v1uSlRXUDIL3Z0CvjMVMHS0ose290PcHg3ShJ933mAU8S4jfpLe/y9JneJoKtwGB/Sr2O/bj/mAqmjUGwg2oc2Kqtfz0mb2ethLi2iTr9LbXn1pzZPt0HsQjOEvM07iPQ20dW1tEIjBUo+yqtQmrf+QgPzxs719SX6i7dpF94eL69RORuF/Mu//6wR6MxC64+7oAuVGvXS0z6dqX6Z/1S+hO5cTQkQxaBsBCCdJfEJutPffRpdJ5i+K0a1UH2zsvk/1ZsX+OvpkXq9gzTWIU9AIa8wthuj0f4NeX3O/2Vy5ZaK+3Mrz7fgO/+o/nqqj//Ex/p0UYIU418WDEPBYDMaepZNiRCpXJeKBZjuvzZ7CI3CcYYKsqL+iV82wr6aFWeQQn5XOFG6oFe2X+Q3CM0ktuq4Na2FBJ0EgMuTCfnOgKkmPsYgoN41YAv2g0a9H0r1uznqMU7FAVyzPgY1uDPxw0ljexzzj89oIfEK2KhlIzvlIVzZB3tvGLqUPDgeX+lV1XY3Ps3kfjtO9a3z8hETBsf2bcx3jgWsQtfNA+tJEEa57hBDxB4MYfL1/lKQh0pv3u4DP4HTt55TVU+1RKtIrrVPG2VQBXH+KUTA5p7vnaueO3e6orB6ADyDsWR2u08GapaUeML/XxRWhq0RwunwQGxPkj3z8DgK4yJrwn1+P+6D24zGY3vjyXP8tmZGqZnnAMXO9RP62OuGSOiMIrXUO7jWz++wNX5YOHrBG2QkH2/pJZyvp8Wr+eu1k8MxSJ0TL+jcht0OCVK0MO3IBJEtsQV6+aeMFpK1sO0w+O/pq1zAxrQjpiAg+4Mt6Zlt8KfqsJPKkX7I8mtPqDe/6TEQA2nOvuEVaoeCsK7fxsSBKEf8+AApTsgfPj4Mks3asONoYhbefSYEuV4Ov6heyiJjpNqCKoh2RgbMtQotrVJK7aA/T3O69CKxCbFRS1P5AZVFbvnitTi8crLRh+OrqwHF6GsGAgTfDUNrz2cnI+7BRnEziNGOaehZLbUm68vogP+9vLLlnuubMP2PHHGGveXwqC3Acot5Nd1IUTfLnMpmbdyg7ElfoZ8aU2SVo5OdYuL+xRly2dRMFL3y70b0steciuaBDVoUxsgecnAWsDAOYyBr3ne4hJjwFxEbj1CVaTSs+vUoADBKUb9FTXgSigO3WsTikZL1QnoNYZfckQG2nkc8nireiTa+LVi0Oe19hwPwT8lokbYSplgHkNnCDyKX7+tq7y1Xr0oS1rnIyFoHNDc/57pXyyX+e5uPAeFLIItM2PBYvkO9BirSAWCg3ATKmv2+D2Xrnq8Pfb8+HLfrV6vpRbf00/60g9FMAPV9I53KVQU5J/UdMnjuX9+hkZbIpRJVMh7++boppbiCw4EzxhAKNaojMTnrGjHJCpwfbMQQRMlKM+7x1tuqevKpXwoZl8dsLPNcgtPvwchQJnEqfxxsBOsDt/7LMzzjUYDqqHIt3bXwRasvFmJ7k5QgyLiTnkB/u01tFPs7h21HfOotc3GKQOIwIKgaQzQAjMYmNVD7dbQONyqUnLBdsaEJ6KAq1TdShnT5l6FEyBOa6/Rw39T1fszxhbSN+n2P2V0lXlBzXdG3sTKVXtbcjiGcytGmmcDJd5shiot9UTP3qrdo6hfY701cfMla+8E4BxXehcfmKZ0KSRRXmQeUs5tjFqCDUbGg1H4Tr0DfoIJli2BWORJZ3WNpfd2Fciabgy/rL9EBRqmbIW2wi+Vm96WvL+Sf/QKydOHDjzlsB4NN88ihZvJzbZ8XqQ2gNOIPPyV7R6Mh/ApHM0t/ZKw8ISaxaH044guHbhtK2YTLK5g8JN6OJ1K3pBVyV9hSumyLi1J/NaYpBqobBPMLhMbL81E3tfhz+pUzaL7WQTetLm17liTdsXgnGTYXYddx5wxzo2ibh3OVNoBjgAAAA";
// The cut-out pictures (Thrice's Gemini art). build.js puts in only the ones this command uses;
// anything missing falls back to the old drawn shape.
var ART          = {"cane":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/cane.webp","driver_body":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/driver_body.webp","flake_a":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/flake_a.webp","flake_b":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/flake_b.webp","flake_c":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/flake_c.webp","ornament":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/ornament.webp","plow":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/plow.webp","reindeer_back":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/reindeer_back.webp","reindeer_lead":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/reindeer_lead.webp","sleigh":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/sleigh.webp","splat":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/splat.webp","star":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/star.webp","tree":"https://cdn.jsdelivr.net/gh/ThriceTheThird/thrice-christmas-art@05081e94f2e114600b66c0ba4f8e33c186838ce5/tree.webp"};
// Where the webcam sits on screen, as parts of the screen (0 to 1): center x, center y, width, height.
// Default = [W] Cam in the Working scenes (656x369 at 1856,332 on 2560x1440). Change if the cam moves.
var CAM          = { x: 0.853, y: 0.359, w: 0.256, h: 0.256 };

var extraData = (typeof window.get_extra_datas === "function") ? window.get_extra_datas() : {};
if (typeof extraData === "string") { try { extraData = JSON.parse(extraData); } catch (e) { extraData = {}; } }
if (!extraData || typeof extraData !== "object") extraData = {};

var MODE = /^(hohoho|slay|snow|blizzard|snowball|dreamball|ornament|canes|tree|treeall|treeclear|plow)$/.test(extraData.mode || "") ? extraData.mode : DEFAULT_MODE;
var viewerName = extraData.viewer_name ? String(extraData.viewer_name) : "Chat";

/* A newer run replaces an older one: the older run's leftover timers do nothing. */
var myRun = window.__xmRun = (window.__xmRun || 0) + 1;
var setTimeout = function (fn, ms) { return window.setTimeout(function () { if (window.__xmRun === myRun) fn(); }, ms); };
var setInterval = function (fn, ms) { var id = window.setInterval(function () { if (window.__xmRun === myRun) fn(); else window.clearInterval(id); }, ms); return id; };

function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function rnd(a, b) { return a + Math.random() * (b - a); }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

var W = window.innerWidth || 1920;
var H = window.innerHeight || 1080;
var S = Math.max(0.5, Math.min(1.8, W / 1920));

/* ---------- Sound (built in, no files) ---------- */
var ac = null, bus = null;
try {
  var AC = window.AudioContext || window.webkitAudioContext;
  if (AC) {
    // ONE audio engine per page, reused by every run: a new one each run starts slowly (the sound lags the picture) and they pile up
    if (window.__xmAC && window.__xmAC.state !== "closed") { ac = window.__xmAC; bus = window.__xmBus; }
    else {
      ac = window.__xmAC = new AC();
      bus = window.__xmBus = ac.createDynamicsCompressor();      // keeps layered sounds from clipping
      bus.threshold.value = -16; bus.knee.value = 12; bus.ratio.value = 4; bus.attack.value = 0.003; bus.release.value = 0.25;
      bus.connect(ac.destination);
    }
    if (ac.state !== "running" && ac.resume) ac.resume();
  }
} catch (e) { ac = null; bus = null; }

var NOTE = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, D6: 1174.7, E6: 1318.5, G6: 1568, A6: 1760, C7: 2093 };
var PENTA = [NOTE.C6, NOTE.D6, NOTE.E6, NOTE.G6, NOTE.A6, NOTE.C7];

function noiseBuf(sec) {
  var len = Math.floor(ac.sampleRate * sec), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
  for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

// a bell / glass "ting": inharmonic partials that die at different speeds
function bellNote(t, f, vol, dec) {
  if (!ac) return;
  [[1, 1, 1], [2.76, 0.5, 0.6], [5.4, 0.25, 0.4], [8.93, 0.12, 0.25]].forEach(function (p) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.value = f * p[0];
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol * p[1] * VOLUME, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0003, t + dec * p[2]);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + dec * p[2] + 0.05);
  });
}

// a music-box / celesta note: soft, plucky, mostly the fundamental
function boxNote(t, f, vol) {
  if (!ac) return;
  [[1, 1, 1.3], [2, 0.28, 0.7], [4, 0.1, 0.35]].forEach(function (p) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.value = f * p[0];
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol * p[1] * VOLUME, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0003, t + p[2]);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + p[2] + 0.05);
  });
}

// real-feeling sleigh bells: a burst of bright noise plus a few metal rings, arcing loud in the middle
function sleighBells(t, n, vol) {
  if (!ac) return;
  var nb = noiseBuf(0.2), st = t;
  for (var i = 0; i < n; i++) {
    var arc = 0.35 + 0.65 * Math.sin(Math.PI * (i + 0.5) / n), v = (vol || 1) * arc * VOLUME;
    var src = ac.createBufferSource(), hp = ac.createBiquadFilter(), bp = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = nb; hp.type = "highpass"; hp.frequency.value = 4200;
    bp.type = "bandpass"; bp.frequency.value = rnd(6000, 9500); bp.Q.value = 2.5;
    g.gain.setValueAtTime(0.0001, st);
    g.gain.linearRampToValueAtTime(0.28 * v, st + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0005, st + 0.11);
    src.connect(hp); hp.connect(bp); bp.connect(g); g.connect(bus); src.start(st); src.stop(st + 0.14);
    [3400, 4700, 5900].forEach(function (fr) {
      var o = ac.createOscillator(), og = ac.createGain();
      o.type = "sine"; o.frequency.value = fr * rnd(0.97, 1.03);
      og.gain.setValueAtTime(0.0001, st);
      og.gain.linearRampToValueAtTime(0.05 * v, st + 0.004);
      og.gain.exponentialRampToValueAtTime(0.0003, st + rnd(0.12, 0.22));
      o.connect(og); og.connect(bus); o.start(st); o.stop(st + 0.26);
    });
    st += rnd(0.05, 0.095);
  }
}

// a jolly "ho": warm voice with a little vibrato, a breath of air, glides down
function ho(t, f, dur) {
  if (!ac) return;
  var out = ac.createGain();
  out.gain.setValueAtTime(0.0001, t);
  out.gain.linearRampToValueAtTime(VOLUME * 0.9, t + 0.05);
  out.gain.setValueAtTime(VOLUME * 0.9, t + dur * 0.45);
  out.gain.exponentialRampToValueAtTime(0.001, t + dur);
  var sh = ac.createWaveShaper(), curve = new Float32Array(256);
  for (var i = 0; i < 256; i++) { var x = i / 128 - 1; curve[i] = Math.tanh(x * 1.7); }
  sh.curve = curve;
  sh.connect(out); out.connect(bus);
  var osc = ac.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(f * 1.25, t);
  osc.frequency.exponentialRampToValueAtTime(f, t + dur * 0.35);
  osc.frequency.exponentialRampToValueAtTime(f * 0.86, t + dur);
  var lfo = ac.createOscillator(), lg = ac.createGain();       // vibrato
  lfo.frequency.value = 5.6; lg.gain.value = f * 0.025; lfo.connect(lg); lg.connect(osc.frequency);
  [[480, 5, 1.0], [880, 7, 0.55], [2300, 8, 0.12]].forEach(function (fm) {
    var bp = ac.createBiquadFilter(), g = ac.createGain();
    bp.type = "bandpass"; bp.frequency.setValueAtTime(fm[0] * 1.15, t); bp.frequency.linearRampToValueAtTime(fm[0], t + 0.12);
    bp.Q.value = fm[1]; g.gain.value = fm[2];
    osc.connect(bp); bp.connect(g); g.connect(sh);
  });
  var sub = ac.createOscillator(), sg = ac.createGain();
  sub.type = "sine"; sub.frequency.setValueAtTime(f * 0.7, t);
  sub.frequency.exponentialRampToValueAtTime(f * 0.5, t + dur);
  sg.gain.value = 1.1; sub.connect(sg); sg.connect(sh);
  var br = ac.createBufferSource(), bg = ac.createGain(), bf = ac.createBiquadFilter();   // breath
  br.buffer = noiseBuf(0.3); bf.type = "bandpass"; bf.frequency.value = 1500; bf.Q.value = 0.8;
  bg.gain.setValueAtTime(0.0001, t); bg.gain.linearRampToValueAtTime(0.12 * VOLUME, t + 0.03); bg.gain.exponentialRampToValueAtTime(0.0005, t + 0.2);
  br.connect(bf); bf.connect(bg); bg.connect(bus); br.start(t); br.stop(t + 0.3);
  osc.start(t); osc.stop(t + dur + 0.05); sub.start(t); sub.stop(t + dur + 0.05); lfo.start(t); lfo.stop(t + dur + 0.05);
}

// the first line of "Jingle Bells" (public domain, 1857) on a music box
function jingleTune(t) {
  var u = 0.16, seq = [["E5", 1], ["E5", 1], ["E5", 2], ["E5", 1], ["E5", 1], ["E5", 2], ["E5", 1], ["G5", 1], ["C5", 1.5], ["D5", 0.5], ["E5", 4]], at = t;
  seq.forEach(function (n) { boxNote(at, NOTE[n[0]] * 2, 0.34); boxNote(at, NOTE[n[0]], 0.12); at += n[1] * u; });
}

// SLAY: a bell chord stab, a bass drop, and a clap
function stab(t) {
  [NOTE.C6, NOTE.E6, NOTE.G6, NOTE.C7].forEach(function (f, i) { bellNote(t + i * 0.012, f, 0.2, 1.8); });
}
function drop(t) {
  if (!ac) return;
  var o = ac.createOscillator(), g = ac.createGain();
  o.type = "sine"; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.7);
  g.gain.setValueAtTime(VOLUME, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + 1);
}
function clap(t) {
  if (!ac) return;
  [0, 0.012, 0.026].forEach(function (d) {
    var src = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = noiseBuf(0.2); bp.type = "bandpass"; bp.frequency.value = 1900; bp.Q.value = 0.9;
    g.gain.setValueAtTime(0.0001, t + d); g.gain.linearRampToValueAtTime(0.5 * VOLUME, t + d + 0.002); g.gain.exponentialRampToValueAtTime(0.0005, t + d + 0.14);
    src.connect(bp); bp.connect(g); g.connect(bus); src.start(t + d); src.stop(t + d + 0.18);
  });
}

// SNOW: a soft swell of wind, with twinkles falling through it
function windSwell(t, dur, vol) {
  if (!ac) return;
  var src = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = noiseBuf(2); src.loop = true;
  bp.type = "bandpass"; bp.Q.value = 0.9;
  bp.frequency.setValueAtTime(380, t); bp.frequency.linearRampToValueAtTime(950, t + dur * 0.5); bp.frequency.linearRampToValueAtTime(420, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol * VOLUME, t + dur * 0.45); g.gain.linearRampToValueAtTime(0.0001, t + dur);
  src.connect(bp); bp.connect(g); g.connect(bus); src.start(t); src.stop(t + dur + 0.05);
}
function twinkles(t, n, span, vol) {
  for (var i = 0; i < n; i++) boxNote(t + rnd(0, span), pick(PENTA), vol * rnd(0.5, 1));
}

// ORNAMENT: glass tings
function ting(t, f) { bellNote(t, f, 0.22, 2.4); }

function thump(t) {                 // snowball hit: a soft noise burst
  if (!ac) return;
  var len = Math.floor(ac.sampleRate * 0.25), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
  for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  var src = ac.createBufferSource(), lp = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = buf; lp.type = "lowpass"; lp.frequency.value = 900; g.gain.value = VOLUME * 1.2;
  src.connect(lp); lp.connect(g); g.connect(ac.destination); src.start(t);
  var o = ac.createOscillator(), og = ac.createGain();
  o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.2);
  og.gain.setValueAtTime(VOLUME, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
  o.connect(og); og.connect(ac.destination); o.start(t); o.stop(t + 0.3);
}
function now() { return ac ? ac.currentTime + 0.02 : 0; }

/* ---------- Pieces ---------- */
// A picture, centered in a sz x sz box (the old shapes were all square boxes).
function artBox(name, sz, extra) {
  return '<div style="width:' + sz + 'px;height:' + sz + 'px;display:flex;align-items:center;justify-content:center">' +
    '<img src="' + ART[name] + '" style="max-width:' + sz + 'px;max-height:' + sz + 'px;display:block;' + (extra || '') + '" alt=""></div>';
}
function caneSvg(sz) {
  if (ART.cane) return artBox("cane", sz);
  var p = "M12,36 L12,14 Q12,5 20,5 Q28,5 28,13";
  return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 40 40">' +
    '<path d="' + p + '" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="' + p + '" fill="none" stroke="#d6212b" stroke-width="6" stroke-linecap="round" stroke-dasharray="5 5"/></svg>';
}
var ORN_COLORS = ["#d6212b", "#e8b83a", "#2f7fd6", "#1f9d55", "#c04bd0"];
// The ornament picture is red; the other colors are a color shift of the glass. The gold cap is drawn again on top, unshifted.
var ORN_SHIFT = { "#d6212b": "", "#e8b83a": "hue-rotate(48deg) saturate(1.15) brightness(1.2)", "#2f7fd6": "hue-rotate(215deg) brightness(1.05)",
                  "#1f9d55": "hue-rotate(140deg) brightness(.95)", "#c04bd0": "hue-rotate(295deg) brightness(1.08)" };
var ORN_CAP = 0.235;                 // top part of the picture that is the cap + loop
function ornSvg(sz, c) {
  c = c || pick(ORN_COLORS);
  if (ART.ornament) {
    var f = ORN_SHIFT[c] || "", img = '<img src="' + ART.ornament + '" style="max-width:' + sz + 'px;max-height:' + sz + 'px;display:block;';
    return '<div style="width:' + sz + 'px;height:' + sz + 'px;display:flex;align-items:center;justify-content:center"><div style="position:relative">' +
      img + (f ? 'filter:' + f : '') + '" alt="">' +
      (f ? img + 'position:absolute;left:0;top:0;clip-path:inset(0 0 ' + Math.round((1 - ORN_CAP) * 100) + '% 0)" alt="">' : '') + '</div></div>';
  }
  return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 40 40"><rect x="16" y="2" width="8" height="7" rx="2" fill="#d9a82e"/>' +
    '<circle cx="20" cy="24" r="14" fill="' + c + '"/><ellipse cx="14" cy="18" rx="4" ry="3" fill="#fff" opacity=".55"/></svg>';
}
function flakeHtml(sz) {
  var fl = ["flake_a", "flake_b", "flake_c"].filter(function (k) { return ART[k]; });
  if (fl.length) return '<img src="' + ART[pick(fl)] + '" style="width:' + sz + 'px;height:auto;display:block;filter:drop-shadow(0 0 ' + Math.max(2, Math.round(sz / 14)) + 'px #9fd8ff)" alt="">';
  return '<span style="font-size:' + sz + 'px;color:#e6f6ff;text-shadow:0 0 6px #9fd8ff;line-height:1">' + pick(["❄", "❅", "❆"]) + '</span>';
}
function sparkHtml(sz) {
  return '<span style="font-size:' + sz + 'px;line-height:1">' + pick(["✨", "⭐", "✦"]) + '</span>';
}

function deer(x, y, lead, shades, flip) {
  var nose = lead ? '#ff2a2a' : '#5a3a1e';
  var glow = lead ? '<circle cx="62" cy="-22" r="12" fill="#ff2a2a" opacity=".35" class="xm-glow"/>' : '';
  function leg(lx, delay) {
    return '<g class="xm-leg" style="animation-delay:' + delay + 's"><rect x="' + lx + '" y="10" width="8" height="30" rx="4" fill="#8a5530"/>' +
           '<ellipse cx="' + (lx + 4) + '" cy="40" rx="6" ry="3.5" fill="#3a2414"/></g>';
  }
  var shade = shades
    ? '<rect x="40" y="-35" width="17" height="8" rx="3" fill="#111"/><rect x="42" y="-34" width="5" height="2.5" rx="1" fill="#6bd0ff" opacity=".8"/>'
    : '<circle cx="47" cy="-31" r="2.4" fill="#1a1a1a"/>';
  return '<g transform="translate(' + x + ',' + y + ')">' +
    leg(-34, 0.17) + leg(-22, 0) + leg(18, 0.17) + leg(30, 0) +
    '<ellipse cx="0" cy="0" rx="42" ry="21" fill="#a8703f"/>' +
    '<ellipse cx="0" cy="9" rx="34" ry="10" fill="#c58a56" opacity=".6"/>' +
    '<circle cx="-42" cy="-6" r="7" fill="#fff"/>' +
    '<path d="M28,-8 L46,-30 L52,-24 L36,0 Z" fill="#a8703f"/>' +
    '<circle cx="46" cy="-28" r="14" fill="#a8703f"/>' +
    '<ellipse cx="57" cy="-22" rx="11" ry="8" fill="#c58a56"/>' +
    glow + '<circle cx="64" cy="-22" r="5.5" fill="' + nose + '"/>' +
    shade +
    '<ellipse cx="36" cy="-40" rx="4" ry="8" fill="#8a5530" transform="rotate(-25 36 -40)"/>' +
    '<g stroke="#5a3a1e" stroke-width="3.5" fill="none" stroke-linecap="round">' +
    '<path d="M41,-40 L36,-58 L27,-64 M36,-58 L43,-68"/><path d="M48,-40 L50,-60 L59,-67 M50,-60 L42,-70"/></g>' +
    '</g>';
}

// Sleigh from the pictures. Numbers are in the same 760 x 250 box the drawn sleigh used.
var SLEIGH_ART = {
  sleigh: [20, -67, 390],            // x, y, width
  claus:  [176, -42, 116],           // x, y, size (head on the drawn body, in the seat)
  lead:   [575, 20, 195],            // red-nose reindeer
  back:   [430, 34, 195],            // second reindeer
  leadEye: [0.745, 0.355], backEye: [0.775, 0.35],   // where the eyes are, as parts of each reindeer picture (for the SLAY shades)
  reins: "M298,47 C370,52 440,100 520,140 M300,45 C400,70 560,128 630,122",   // from Thrice's mitten to the reindeer
  front: "M150,40 L160,47 C180,85 195,118 211,121 C228,128 255,125 268,114 C276,105 280,95 281,89 L283,60 L286,50 L420,50 L420,240 L150,240 Z",   // sleigh front wall, drawn again over the body
  body: '<path d="M204,66 C210,56 268,56 274,66 C284,72 288,86 288,100 L288,134 L194,134 L194,100 C194,84 196,72 204,66 Z" fill="#a8121c" stroke="#3d070b" stroke-width="2.5"/>' +
        '<rect x="233" y="66" width="12" height="70" fill="#f6f6f6" stroke="#bbb" stroke-width="1"/>' +
        '<path d="M200,92 Q197,110 200,128" stroke="#7d0d15" stroke-width="3" fill="none"/>',
  collar: '<ellipse cx="239" cy="64" rx="29" ry="7" fill="#f6f6f6" stroke="#c9c9c9" stroke-width="1.5"/>',
  arm: "M268,80 C282,80 290,68 293,54",
  mitten: '<ellipse cx="292" cy="56" rx="6" ry="8.5" fill="#f6f6f6" stroke="#bbb" transform="rotate(25 292 56)"/><circle cx="296" cy="48" r="8" fill="#262626" stroke="#000"/><circle cx="294" cy="45" r="2.4" fill="#777"/>',
  bodyArt: [178, 50, 205],            // Gemini coat picture (driver_body): x, y, width; collar sits under the head
  bodyCut: 112,
  headShift: 12,                     // move the head right this much over the coat picture (Thrice 2026-12-08)
  chinCut: 66,                       // the head picture stops here (its bottom edge has a dark rim); the coat collar shows below                      // hide the coat below this height (it sits down inside the sleigh)
  reinsArt: "M305,122 C380,120 450,130 520,140 M305,126 C420,130 560,128 630,122",   // from the coat's mittens to the reindeer
  plate: [168, 128]                  // SLAY plate on the sleigh's red side, below the gold trim
};
function picH(name, w) { var d = ART_SIZE[name]; return d ? w * d[1] / d[0] : w; }
var ART_SIZE = {"cane":[90,160],"driver_body":[420,348],"flake_a":[113,128],"flake_b":[113,128],"flake_c":[113,128],"ornament":[204,256],"plow":[640,414],"reindeer_back":[300,286],"reindeer_lead":[300,256],"sleigh":[560,409],"splat":[622,640],"star":[183,200],"tree":[652,930]};
// Sunglasses for a reindeer picture: big lens on the near eye, small lens on the far side, arm back to the ear.
// ex, ey = eye centre; u = 1% of the picture's width.
function deerShades(ex, ey, u) {
  function P(x, y) { return (ex + x * u).toFixed(1) + ',' + (ey + y * u).toFixed(1); }
  var lens1 = 'M' + P(-6.5, -3.2) + ' L' + P(5.5, -3.4) + ' Q' + P(6, 3.8) + ' ' + P(-0.5, 4) + ' Q' + P(-6.5, 3.6) + ' ' + P(-6.5, -3.2) + ' Z';
  var lens2 = 'M' + P(7.3, -2.8) + ' L' + P(12.7, -2.5) + ' Q' + P(12.9, 3.3) + ' ' + P(9.8, 3.5) + ' Q' + P(7.1, 3.3) + ' ' + P(7.3, -2.8) + ' Z';
  return '<g transform="rotate(6 ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + ')">' +
    '<path d="M' + P(-6.3, -2) + ' L' + P(-16, -5.5) + '" stroke="#111" stroke-width="' + (1.4 * u).toFixed(2) + '" stroke-linecap="round"/>' +
    '<path d="M' + P(5.4, -2.6) + ' Q' + P(6.6, -4) + ' ' + P(7.3, -2.1) + '" stroke="#111" stroke-width="' + (1.3 * u).toFixed(2) + '" fill="none"/>' +
    '<path d="' + lens2 + '" fill="#151515" stroke="#000" stroke-width="' + (0.5 * u).toFixed(2) + '"/>' +
    '<path d="' + lens1 + '" fill="#151515" stroke="#000" stroke-width="' + (0.5 * u).toFixed(2) + '"/>' +
    '<path d="M' + P(-4.5, -1.6) + ' L' + P(-1, -1.8) + '" stroke="#6bd0ff" stroke-width="' + (0.9 * u).toFixed(2) + '" stroke-linecap="round" opacity=".85"/>' +
    '<path d="M' + P(8.7, -1.3) + ' L' + P(10.7, -1.3) + '" stroke="#6bd0ff" stroke-width="' + (0.7 * u).toFixed(2) + '" stroke-linecap="round" opacity=".7"/>' +
    '</g>';
}
// Thrice's sunglasses (front view), cx/cy = between the eyes.
function thriceShades(cx, cy) {
  function lens(x) { return '<path d="M' + (x - 15) + ',' + (cy - 7) + ' L' + (x + 15) + ',' + (cy - 7) + ' Q' + (x + 15) + ',' + (cy + 9) + ' ' + (x + 2) + ',' + (cy + 9) + ' L' + (x - 4) + ',' + (cy + 9) + ' Q' + (x - 15) + ',' + (cy + 8) + ' ' + (x - 15) + ',' + (cy - 7) + ' Z" fill="#151515" stroke="#000" stroke-width="1.5"/>' +
    '<path d="M' + (x - 10) + ',' + (cy - 3) + ' L' + (x - 2) + ',' + (cy - 3) + '" stroke="#6bd0ff" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>'; }
  return '<path d="M' + (cx - 34) + ',' + (cy - 6) + ' L' + (cx + 34) + ',' + (cy - 6) + '" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>' +
    lens(cx - 16) + lens(cx + 16);
}
function sleighArtSvg(slay) {
  var A = SLEIGH_ART, out = '';
  function deerImg(name, p, eye, delay) {
    var h = picH(name, p[2]), sh = '';
    if (slay) {
      sh = deerShades(p[0] + p[2] * eye[0], p[1] + h * eye[1], p[2] / 100);
    }
    return '<g class="xm-gal2" style="animation-delay:' + delay + 's"><image href="' + ART[name] + '" x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="' + h.toFixed(1) + '"/>' + sh + '</g>';
  }
  out += deerImg("reindeer_back", A.back, A.backEye, 0.17) + deerImg("reindeer_lead", A.lead, A.leadEye, 0);
  var c = A.claus, s = A.sleigh;
  var sleighImg = '<image href="' + ART.sleigh + '" x="' + s[0] + '" y="' + s[1] + '" width="' + s[2] + '" height="' + picH("sleigh", s[2]).toFixed(1) + '"/>';
  out += sleighImg;
  var bodyArt = CLAUS_IMG && ART.driver_body;
  if (bodyArt) {
    var b = A.bodyArt;
    c = [c[0] + A.headShift, c[1], c[2]];   // head sits a little further right on the coat
    out += '<defs><clipPath id="xmSeat"><rect x="0" y="-200" width="760" height="' + (A.bodyCut + 200) + '"/></clipPath></defs>' +
      '<image clip-path="url(#xmSeat)" href="' + ART.driver_body + '" x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + picH("driver_body", b[2]).toFixed(1) + '"/>';
    out += '<defs><clipPath id="xmChin"><rect x="0" y="-200" width="760" height="' + (A.chinCut + 200) + '"/></clipPath></defs>' +
      '<image clip-path="url(#xmChin)" href="' + CLAUS_IMG + '" x="' + c[0] + '" y="' + c[1] + '" width="' + c[2] + '" height="' + c[2] + '"/>';
    if (slay) out += thriceShades(c[0] + 53, c[1] + 64);
    out += '<defs><clipPath id="xmFront"><path d="' + A.front + '"/></clipPath></defs><g clip-path="url(#xmFront)">' + sleighImg + '</g>';
  } else if (CLAUS_IMG) {
    out += A.body;
    out += '<image href="' + CLAUS_IMG + '" x="' + c[0] + '" y="' + c[1] + '" width="' + c[2] + '" height="' + c[2] + '"/>';
    if (slay) out += thriceShades(c[0] + 53, c[1] + 64);
    out += '<defs><clipPath id="xmFront"><path d="' + A.front + '"/></clipPath></defs><g clip-path="url(#xmFront)">' + sleighImg + '</g>';
    out += A.collar +
      '<path d="' + A.arm + '" stroke="#3d070b" stroke-width="17" fill="none" stroke-linecap="round"/><path d="' + A.arm + '" stroke="#a8121c" stroke-width="12.5" fill="none" stroke-linecap="round"/>' +
      A.mitten;
  }
  out += '<path d="' + (bodyArt ? A.reinsArt : A.reins) + '" stroke="#e8b83a" stroke-width="3" fill="none"/>';
  if (slay) out += '<rect x="' + A.plate[0] + '" y="' + A.plate[1] + '" width="96" height="28" rx="5" fill="#111" stroke="#e8b83a" stroke-width="3"/>' +
    '<text x="' + (A.plate[0] + 48) + '" y="' + (A.plate[1] + 22) + '" text-anchor="middle" font-family="Arial Black,Impact,sans-serif" font-size="22" fill="#e8b83a">SLAY</text>';
  return '<svg id="xmSvg" xmlns="http://www.w3.org/2000/svg" width="' + Math.round(760 * 0.95 * S) + '" viewBox="0 0 760 250" style="overflow:visible">' + out + '</svg>';
}

function sleighSvg(slay) {
  if (ART.sleigh && ART.reindeer_lead && ART.reindeer_back) return sleighArtSvg(slay);
  var plate = slay
    ? '<rect x="130" y="128" width="96" height="28" rx="5" fill="#111" stroke="#e8b83a" stroke-width="3"/>' +
      '<text x="178" y="150" text-anchor="middle" font-family="Arial Black,Impact,sans-serif" font-size="22" fill="#e8b83a">SLAY</text>'
    : '';
  var shades = slay ? '<rect x="196" y="52" width="70" height="17" rx="6" fill="#111"/><rect x="202" y="55" width="22" height="4" rx="2" fill="#6bd0ff" opacity=".8"/>' : '';
  return '<svg id="xmSvg" xmlns="http://www.w3.org/2000/svg" width="' + Math.round(760 * 0.95 * S) + '" viewBox="0 0 760 250" style="overflow:visible">' +
    '<path d="M345,150 C440,120 470,120 520,122 M345,158 C430,140 560,140 630,128" stroke="#e8b83a" stroke-width="3" fill="none"/>' +
    deer(640, 120, true, slay) + deer(530, 135, false, slay) +
    '<g>' +
    '<path d="M70,98 Q40,40 112,52 Q162,44 154,98 Z" fill="#7a4b2a"/><circle cx="112" cy="54" r="9" fill="#d6212b"/>' +
    '<rect x="84" y="62" width="28" height="30" rx="3" fill="#2f7fd6" transform="rotate(-10 98 77)"/>' +
    '<rect x="118" y="56" width="26" height="34" rx="3" fill="#1f9d55" transform="rotate(8 131 73)"/>' +
    '<ellipse cx="236" cy="108" rx="48" ry="26" fill="#c8202a"/>' +
    '<image href="' + CLAUS_IMG + '" x="178" y="-4" width="116" height="116"/>' + shades +
    '<path d="M60,104 L345,104 Q352,172 296,186 L96,186 Q54,172 60,104 Z" fill="#c8202a"/>' +
    '<path d="M60,104 L345,104" stroke="#e8b83a" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M72,122 Q200,140 334,122" stroke="#9c1219" stroke-width="3" fill="none"/>' + plate +
    '<path d="M50,212 L350,212 Q392,212 386,172 M50,212 Q18,212 22,180" stroke="#e8b83a" stroke-width="9" fill="none" stroke-linecap="round"/>' +
    '<path d="M116,186 L116,212 M290,186 L290,212" stroke="#e8b83a" stroke-width="7"/>' +
    '</g></svg>';
}

/* ---------- Page ---------- */
var css =
  '<style>' +
  '.xm-stage{position:fixed;inset:0;overflow:hidden;pointer-events:none;font-family:"Arial Black",Impact,sans-serif}' +
  '.xm-bob{animation:xm-bob 1.3s ease-in-out infinite alternate}' +
  '@keyframes xm-bob{from{transform:translateY(-16px) rotate(-2.5deg)}to{transform:translateY(16px) rotate(2.5deg)}}' +
  '.xm-leg{transform-box:fill-box;transform-origin:50% 0;animation:xm-gal .34s ease-in-out infinite alternate}' +
  '@keyframes xm-gal{from{transform:rotate(-28deg)}to{transform:rotate(28deg)}}' +
  '.xm-gal2{transform-box:fill-box;transform-origin:50% 60%;animation:xm-gal2 .34s ease-in-out infinite alternate}' +
  '@keyframes xm-gal2{from{transform:translateY(-5px) rotate(-4deg)}to{transform:translateY(5px) rotate(3deg)}}' +
  '.xm-glow{animation:xm-pulse .8s ease-in-out infinite alternate}' +
  '@keyframes xm-pulse{from{opacity:.15}to{opacity:.6}}' +
  '.xm-p{position:fixed;animation:xm-fall var(--t) ease-out forwards;transform:translate(-50%,-50%)}' +
  '@keyframes xm-fall{0%{opacity:0;transform:translate(-50%,-50%) scale(.3) rotate(0)}12%{opacity:1}' +
  '100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1) rotate(var(--rot))}}' +
  '.xm-ho{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%) scale(0);opacity:0;white-space:nowrap;' +
  'font-size:' + Math.round(150 * S) + 'px;color:#fff;-webkit-text-stroke:' + Math.round(9 * S) + 'px #b8101c;paint-order:stroke fill;' +
  'text-shadow:0 ' + Math.round(10 * S) + 'px 0 #7a0a12,0 0 ' + Math.round(40 * S) + 'px rgba(255,220,120,.9)}' +
  '.xm-ho.show{animation:xm-pop .55s cubic-bezier(.2,1.6,.4,1) forwards}' +
  '.xm-ho.out{animation:xm-popout .5s ease-in forwards}' +
  '@keyframes xm-pop{from{transform:translate(-50%,-50%) scale(0) rotate(-8deg);opacity:0}to{transform:translate(-50%,-50%) scale(1) rotate(-3deg);opacity:1}}' +
  '@keyframes xm-popout{to{transform:translate(-50%,-80%) scale(.6);opacity:0}}' +
  '.xm-slay{background:linear-gradient(#fff6c0,#ffd34e 45%,#e0a010);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:0;text-shadow:none;' +
  'filter:drop-shadow(0 0 ' + Math.round(22 * S) + 'px rgba(255,210,80,.95)) drop-shadow(0 ' + Math.round(8 * S) + 'px 0 #6b1a00);font-size:' + Math.round(250 * S) + 'px}' +
  '.xm-sub{position:fixed;left:50%;top:58%;transform:translate(-50%,0);opacity:0;color:#fff;font-size:' + Math.round(54 * S) + 'px;' +
  '-webkit-text-stroke:' + Math.round(6 * S) + 'px #0c3b1e;paint-order:stroke fill;text-shadow:0 5px 0 #0c3b1e;white-space:nowrap;transition:opacity .4s}' +
  '.xm-sub.show{opacity:1}' +
  '.xm-flake{position:fixed;top:-5%;animation:xm-snow var(--t) linear forwards}' +
  '@keyframes xm-snow{0%{transform:translate(0,0) rotate(0);opacity:0}8%{opacity:1}92%{opacity:1}' +
  '100%{transform:translate(var(--dx),' + (H * 1.12) + 'px) rotate(var(--rot));opacity:0}}' +
  '.xm-ball{position:fixed;width:' + Math.round(150 * S) + 'px;height:' + Math.round(150 * S) + 'px;border-radius:50%;' +
  'background:radial-gradient(circle at 35% 30%,#fff,#dbeaf6 60%,#b5cde0);box-shadow:0 0 30px rgba(180,220,255,.8)}' +
  '.xm-splat{position:fixed;left:50%;top:50%;width:' + Math.round(900 * S) + 'px;height:' + Math.round(700 * S) + 'px;transform:translate(-50%,-50%) scale(0);opacity:0}' +
  '.xm-splat.hit{animation:xm-splat .25s cubic-bezier(.1,1.5,.4,1) forwards}' +
  '.xm-splat.melt{animation:xm-melt 2s ease-in forwards}' +
  '@keyframes xm-splat{to{transform:translate(-50%,-50%) scale(1);opacity:1}}' +
  '@keyframes xm-melt{from{transform:translate(-50%,-50%) scale(1);opacity:1}to{transform:translate(-50%,-38%) scale(1.04,1.18);opacity:0}}' +
  '@keyframes xm-pilein{from{opacity:0}to{opacity:1}}' +
  '@keyframes xm-puff{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--px),var(--py)) scale(.3);opacity:0}}' +
  '@keyframes xm-twinkle{0%,100%{opacity:.35;transform:scale(.6)}50%{opacity:1;transform:scale(1.15)}}' +
  '.xm-beacon{animation:xm-pulse .35s ease-in-out infinite alternate}' +
  '.xm-wheel{transform-box:fill-box;transform-origin:50% 50%;animation:xm-spin .5s linear infinite}' +
  '@keyframes xm-spin{to{transform:rotate(360deg)}}' +
  '</style>';

/* ---------- Snow pile along the bottom (kept in this overlay's own browser storage) ----------
   WizeBot shows one run at a time and a newer run replaces the stage, so every run draws the
   saved pile again at its start. !snow flakes and !canerain candy crumbs add to it; mode "plow" clears it. */
var PILE_ON     = false;       // false = no pile here: the always-on snowpile/snowpile.html page owns the pile now
var PILE_KEY    = "xmPile.v1";
var PILE_COLS   = 96;          // columns across the screen
var PILE_MAX    = 90;          // tallest the pile gets, px at 1920 wide (Stream Avatars are about 100-110 px tall)
var PILE_AUTO   = 72;          // when the tallest spot reaches this (px at 1920), the snowplow comes by itself at the end of the run
var PILE_SNOW   = 4.0;         // how much one average snowflake adds (px at 1920, spread over a few columns)
var PILE_DUST   = 0.35;        // how much one candy crumb adds
var PILE_SPECKS = 500;         // most candy specks kept in the snow (oldest dropped first)
var SPECK_COLORS = ["#d6212b", "#ff8fa0", "#e8475c"];
var pile = null, pileEl = null, pileDirty = false;

function pileLoad() {
  var p = null;
  try { p = JSON.parse(window.localStorage.getItem(PILE_KEY) || "null"); } catch (e) { p = null; }
  if (!p || !Array.isArray(p.h)) p = { h: [], s: [] };
  if (!Array.isArray(p.s)) p.s = [];
  var h = [];
  for (var i = 0; i < PILE_COLS; i++) {   // resample if the column count ever changes
    var v = p.h.length ? +p.h[Math.min(p.h.length - 1, Math.floor(i * p.h.length / PILE_COLS))] : 0;
    h.push(isFinite(v) ? Math.max(0, Math.min(PILE_MAX, v)) : 0);
  }
  p.h = h;
  return p;
}
function pileSave() {
  if (!pile) return false;
  try {
    window.localStorage.setItem(PILE_KEY, JSON.stringify({
      h: pile.h.map(function (v) { return Math.round(v * 100) / 100; }),
      s: pile.s.slice(-PILE_SPECKS), t: Date.now() }));
    return true;
  } catch (e) { return false; }
}
function pileCol(x) { return Math.max(0, Math.min(PILE_COLS - 1, Math.floor(x / W * PILE_COLS))); }
function pileAt(x) {                  // pile height on screen (px) at screen x
  if (!PILE_ON || !pile) return 0;
  var f = x / W * PILE_COLS - 0.5, i = Math.floor(f), k = f - i;
  var a = pile.h[Math.max(0, Math.min(PILE_COLS - 1, i))], b = pile.h[Math.max(0, Math.min(PILE_COLS - 1, i + 1))];
  return (a + (b - a) * k) * S;
}
function pileAdd(x, amt) {            // amt in px at 1920; spreads over nearby columns and slumps like real snow
  if (!PILE_ON || !pile || x < -20 || x > W + 20) return;
  var c = pileCol(x);
  [[-2, 0.1], [-1, 0.22], [0, 0.36], [1, 0.22], [2, 0.1]].forEach(function (w) {
    var i = c + w[0]; if (i < 0 || i >= PILE_COLS) return;
    pile.h[i] = Math.min(PILE_MAX, pile.h[i] + amt * w[1] * (1 - 0.6 * pile.h[i] / PILE_MAX));
  });
  for (var i = Math.max(0, c - 5); i < Math.min(PILE_COLS - 1, c + 5); i++) {
    var d = pile.h[i] - pile.h[i + 1], over = Math.abs(d) - 2.5;
    if (over > 0) { var m = over * 0.3 * (d > 0 ? 1 : -1); pile.h[i] -= m; pile.h[i + 1] += m; }
  }
  pileDirty = true;
}
function pileSpeck(x, color) {        // a candy crumb stuck in the snow
  if (!PILE_ON || !pile || x < 0 || x > W) return;
  var top = pileAt(x) / S;
  if (top < 1.5) return;
  pile.s.push([Math.round(x / W * 1000) / 1000, Math.round(top * rnd(0.35, 0.95) * 10) / 10, Math.max(0, SPECK_COLORS.indexOf(color))]);
  if (pile.s.length > PILE_SPECKS) pile.s.splice(0, pile.s.length - PILE_SPECKS);
  pileDirty = true;
}
function pileSvg() {
  var hs = Math.round((PILE_MAX + 8) * S), any = false;
  for (var i = 0; i < PILE_COLS; i++) if (pile.h[i] > 0.3) { any = true; break; }
  if (!any) return '';
  var cw = W / PILE_COLS, pts = [[0, pile.h[0]]];
  for (i = 0; i < PILE_COLS; i++) pts.push([(i + 0.5) * cw, pile.h[i]]);
  pts.push([W, pile.h[PILE_COLS - 1]]);
  function y(v) { return (hs - v * S).toFixed(1); }
  var d = 'M0,' + hs + ' L0,' + y(pts[0][1]);
  for (i = 1; i < pts.length - 1; i++) {   // smooth curve through the midpoints
    var mx = (pts[i][0] + pts[i + 1][0]) / 2, mv = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ' Q' + pts[i][0].toFixed(1) + ',' + y(pts[i][1]) + ' ' + mx.toFixed(1) + ',' + y(mv);
  }
  d += ' L' + W + ',' + y(pts[pts.length - 1][1]) + ' L' + W + ',' + hs + ' Z';
  var specks = '';
  pile.s.forEach(function (s, k) {
    var sx = s[0] * W, top = pileAt(sx) / S;
    if (top < 1.5) return;
    var r = (2.6 + hash01(k, 7) * 2.6) * S, cy = +y(top - 0.6 - hash01(k, 3) * 3), c = SPECK_COLORS[s[2]] || SPECK_COLORS[0];
    specks += '<g transform="translate(' + sx.toFixed(1) + ',' + cy.toFixed(1) + ')"><path d="M0,' + (-r).toFixed(1) + ' L' + (r * 0.28).toFixed(1) + ',' + (-r * 0.28).toFixed(1) + ' L' + r.toFixed(1) + ',0 L' + (r * 0.28).toFixed(1) + ',' + (r * 0.28).toFixed(1) + ' L0,' + r.toFixed(1) + ' L' + (-r * 0.28).toFixed(1) + ',' + (r * 0.28).toFixed(1) + ' L' + (-r).toFixed(1) + ',0 L' + (-r * 0.28).toFixed(1) + ',' + (-r * 0.28).toFixed(1) + ' Z" fill="' + c + '" style="transform-box:fill-box;transform-origin:center;filter:drop-shadow(0 0 ' + (r * 0.9).toFixed(1) + 'px ' + c + ');animation:xm-twinkle ' + (1.2 + hash01(k, 5) * 1.6).toFixed(2) + 's ease-in-out ' + (-hash01(k, 9) * 3).toFixed(2) + 's infinite"/></g>';
  });
  return '<svg width="' + W + '" height="' + hs + '" viewBox="0 0 ' + W + ' ' + hs + '" style="display:block;overflow:visible">' +
    '<defs><linearGradient id="xmPileG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#eef5fc"/><stop offset="1" stop-color="#cfdeee"/></linearGradient></defs>' +
    '<path d="' + d + '" fill="url(#xmPileG)" stroke="#ffffff" stroke-width="' + (1.5 * S).toFixed(1) + '"/>' + specks + '</svg>';
}
function pileRender() { if (pileEl && pile) pileEl.innerHTML = pileSvg(); }

var stageEl;
function stage(inner) {
  if (PILE_ON && !pile) pile = pileLoad();
  $(".screen_div").html(css + '<div class="xm-stage" id="xmStage">' +
    inner + '</div>');
  stageEl = document.getElementById("xmStage");
  if (PILE_ON) {
    // kept on document.body, outside WizeBot's screen box, so it stays up between commands
    pileEl = document.getElementById("xmPile");
    if (!pileEl) {
      pileEl = document.createElement("div");
      pileEl.id = "xmPile";
      pileEl.style.cssText = "position:fixed;left:0;bottom:0;width:100%;line-height:0;pointer-events:none;z-index:1;filter:drop-shadow(0 " + (-2 * S).toFixed(1) + "px " + (3 * S).toFixed(1) + "px rgba(110,150,200,.35))";
      document.body.appendChild(pileEl);
    }
    pileEl.style.transition = ""; pileEl.style.opacity = 1; pileEl.style.clipPath = "";
  }
  pileRender();
}
// redraw + save the pile at most every 150 ms while things land in it
setInterval(function () { if (pileDirty) { pileDirty = false; pileRender(); pileSave(); } }, 150);

function spawn(x, y, html, opts) {
  var p = document.createElement("div");
  p.className = "xm-p";
  p.style.left = x + "px"; p.style.top = y + "px";
  p.style.setProperty("--t", rnd(1.4, 2.4).toFixed(2) + "s");
  p.style.setProperty("--dx", Math.round(rnd(-opts.dx, opts.dx)) + "px");
  p.style.setProperty("--dy", Math.round(rnd(opts.dyMin, opts.dyMax)) + "px");
  p.style.setProperty("--rot", Math.round(rnd(-240, 240)) + "deg");
  p.innerHTML = html;
  stageEl.appendChild(p);
  p.addEventListener("animationend", function () { if (p.parentNode) p.parentNode.removeChild(p); });
}

function trailTick(el) {
  var r = el.getBoundingClientRect();
  var x = r.left + r.width * 0.06, y = r.top + r.height * rnd(0.45, 0.85);
  var kind = Math.random();
  var sz = Math.round(rnd(30, 56) * S);
  var html = kind < 0.4 ? caneSvg(sz) : kind < 0.72 ? flakeHtml(sz) : kind < 0.9 ? ornSvg(Math.round(sz * 0.8)) : sparkHtml(sz);
  spawn(x, y, html, { dx: 60 * S, dyMin: 80 * S, dyMax: 260 * S });
}

/* ---------- Modes ---------- */
function runSleigh(slay) {
  var T = slay ? 5.2 : 7.2;
  var sw = Math.round(760 * 0.95 * S);
  var from = -Math.round(sw * 0.95), to = W + Math.round(sw * 0.1);
  var top = Math.round(H * 0.1);
  var anim = '<style>@keyframes xm-fly{from{transform:translateX(' + from + 'px)}to{transform:translateX(' + to + 'px)}}</style>';
  stage(anim +
    '<div id="xmFly" style="position:absolute;left:0;top:' + top + 'px;animation:xm-fly ' + T + 's linear forwards">' +
    '<div class="xm-bob" id="xmBobEl">' + sleighSvg(slay) + '</div></div>' +
    (slay ? '<div class="xm-ho xm-slay" id="xmH0">SLAY</div>' : '<div class="xm-ho" id="xmH0">HO</div><div class="xm-ho" id="xmH1">HO</div><div class="xm-ho" id="xmH2">HO!</div>') +
    '<div class="xm-sub" id="xmSub">' + esc(viewerName) + (slay ? ' is slaying the sleigh' : ' called Santa!') + '</div>');

  var fly = document.getElementById("xmFly"), bob = document.getElementById("xmBobEl");
  var trail = setInterval(function () { trailTick(bob); }, 55);
  var tStart = now();
  var hoLag = 0;
  { try { var hoSnd = new Audio(slay ? "https://datas-01.wizebot.tv/files_upload/global/1040752/cmd_4214836/c69afa754385beb66dbe867f2b72ba1e.mp3" : "https://datas-01.wizebot.tv/files_upload/global/1040752/cmd_4214834/7ac93db1adbbe1e9849ea57cdbff7dd6.mp3"); hoSnd.volume = 0.5; var hoT0 = Date.now(); hoSnd.addEventListener("playing", function () { hoLag = Math.min(1500, Date.now() - hoT0); }); hoSnd.play().catch(function () {}); } catch (e) {} }
  // !hohoho and !slay play their voice here (the command's own Sound volume stays 0) so the words wait for it

  var mid = T * 0.34 * 1000;
  if (slay) {
    setTimeout(function () { setTimeout(function () { document.getElementById("xmH0").classList.add("show"); document.getElementById("xmSub").classList.add("show"); }, hoLag); }, mid);
    setTimeout(function () { var e = document.getElementById("xmH0"); e.classList.remove("show"); e.classList.add("out"); document.getElementById("xmSub").classList.remove("show"); }, mid + 2300 + 600);
  } else {
    [0, 1, 2].forEach(function (i) {
      setTimeout(function () { setTimeout(function () {
        var e = document.getElementById("xmH" + i);
        if (i > 0) document.getElementById("xmH" + (i - 1)).classList.add("out");
        e.classList.add("show");
        if (i === 0) document.getElementById("xmSub").classList.add("show");
      }, hoLag); }, [2430, 2760, 3080][i]);   // timed to the HO words in the voice file
    });
    setTimeout(function () { var e = document.getElementById("xmH2"); e.classList.remove("show"); e.classList.add("out"); document.getElementById("xmSub").classList.remove("show"); }, mid + 3100);
  }
  setTimeout(function () { clearInterval(trail); }, T * 1000 + 100);
  return (T + 2.8) * 1000;
}

function snowPuff(x, y, sz) {      // a flake hits the snow: a tiny burst of white bits
  if (!stageEl) return;
  var n = 5 + Math.floor(Math.random() * 3), html = '';
  for (var i = 0; i < n; i++) {
    var a = Math.PI * (1.1 + 0.8 * i / (n - 1)) + rnd(-0.15, 0.15), d = sz * rnd(0.5, 0.9), r = Math.max(2, sz * rnd(0.08, 0.14));
    html += '<div style="position:absolute;left:' + (x - r).toFixed(1) + 'px;top:' + (y - r).toFixed(1) + 'px;width:' + (2 * r).toFixed(1) + 'px;height:' + (2 * r).toFixed(1) + 'px;border-radius:50%;background:#fff;box-shadow:0 0 ' + (r * 2).toFixed(0) + 'px rgba(255,255,255,.9);--px:' + (Math.cos(a) * d).toFixed(1) + 'px;--py:' + (Math.sin(a) * d * 0.7).toFixed(1) + 'px;animation:xm-puff .55s ease-out forwards"></div>';
  }
  var box = document.createElement("div");
  box.innerHTML = html;
  stageEl.appendChild(box);
  window.setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 700);
}
function runSnow() {
  var n = Math.round(90 * Math.min(1.5, S + 0.3));
  var out = '', fl = [];
  for (var i = 0; i < n; i++) {
    var f = { t: rnd(6, 11), delay: rnd(0, 4), left: rnd(-2, 100), dx: Math.round(rnd(-160, 160)), sz: Math.round(rnd(18, 54) * S) };
    fl.push(f);
    out += '<div class="xm-flake" style="left:' + f.left.toFixed(1) + '%;animation-delay:' + f.delay.toFixed(2) + 's;--t:' + f.t.toFixed(2) + 's;--dx:' + f.dx + 'px;--rot:' + Math.round(rnd(-360, 360)) + 'deg">' + flakeHtml(f.sz) + '</div>';
  }
  stage(out + '<div class="xm-sub" id="xmSub" style="top:8%;font-size:' + Math.round(48 * S) + 'px">❄ ' + esc(viewerName) + ' made it snow ❄</div>');
  // each flake settles into the pile: it vanishes where it reaches the snow top and adds to it
  var els = [].slice.call(stageEl.querySelectorAll(".xm-flake")), left = els.length;
  (function land() {
    if (window.__xmRun !== myRun || !left) return;
    els.forEach(function (el, k) {
      if (!el) return;
      var r = el.getBoundingClientRect();
      if (r.height <= 0 || r.top < 0) return;
      var cx = r.left + r.width / 2, ground = H - pileAt(cx);
      if (r.top + r.height * 0.6 >= ground) {
        el.style.visibility = "hidden"; els[k] = null; left--;
        pileAdd(cx, PILE_SNOW * (fl[k].sz / S) / 36);
        snowPuff(cx, ground, fl[k].sz);
      }
    });
    requestAnimationFrame(land);
  })();
  setTimeout(function () { document.getElementById("xmSub").classList.add("show"); }, 200);
  setTimeout(function () { document.getElementById("xmSub").classList.remove("show"); }, 4200);
  return 15500;
}

/* ---------- Blizzard: a serious storm. Dark sky, strong wind from the left, thick snow, howling gusts.
   The always-on snowpile page (snowpile/snowpile.html) fills the pile near the top; this overlay only draws the storm. */
var BLIZ_TIME  = 18;     // seconds of storm (snow keeps falling until about 3 s after this)
var BLIZ_DOTS  = 900;    // small snow dots in the air at once (one canvas, cheap; more = thicker)
var BLIZ_FLAKES = 90;    // big art flakes on top
var BLIZ_DARK  = 0.55;   // how dark the sky gets, 0 to 1
var BLIZ_WIND  = 0.9;    // wind sound loudness, on top of VOLUME (0 = no sound)
function blizzardSound(t, T) {
  if (!ac || BLIZ_WIND <= 0) return;
  var v = VOLUME * BLIZ_WIND;
  // low roar under everything
  var a = ac.createBufferSource(), lp = ac.createBiquadFilter(), ga = ac.createGain();
  a.buffer = noiseBuf(T + 1); lp.type = "lowpass"; lp.frequency.value = 320;
  ga.gain.setValueAtTime(0.0001, t); ga.gain.linearRampToValueAtTime(0.55 * v, t + 1.0);
  ga.gain.setValueAtTime(0.55 * v, t + T - 2.5); ga.gain.linearRampToValueAtTime(0.0001, t + T);
  a.connect(lp); lp.connect(ga); ga.connect(bus); a.start(t); a.stop(t + T + 0.5);
  // howling gusts: a whistling band that swoops up and down
  var b = ac.createBufferSource(), bp = ac.createBiquadFilter(), gb = ac.createGain();
  b.buffer = noiseBuf(T + 1); bp.type = "bandpass"; bp.Q.value = 7; bp.frequency.setValueAtTime(500, t);
  gb.gain.setValueAtTime(0.0001, t);
  for (var k = 0.5; k < T - 1.5; k += rnd(1.6, 3)) {
    var peak = rnd(0.12, 0.3) * v, f = rnd(600, 1300);
    gb.gain.linearRampToValueAtTime(peak, t + k); bp.frequency.linearRampToValueAtTime(f, t + k);
    gb.gain.linearRampToValueAtTime(peak * 0.25, t + k + rnd(0.8, 1.4)); bp.frequency.linearRampToValueAtTime(f * 0.6, t + k + 1.2);
  }
  gb.gain.linearRampToValueAtTime(0.0001, t + T);
  b.connect(bp); bp.connect(gb); gb.connect(bus); b.start(t); b.stop(t + T + 0.5);
}
function runBlizzard() {
  var T = BLIZ_TIME, out = '', i;
  out += '<style>' +
    '.xm-bz{position:fixed;top:-6%;animation:xm-bz var(--t) linear forwards;opacity:0}' +
    '@keyframes xm-bz{0%{transform:translate(0,0) rotate(0);opacity:0}6%{opacity:var(--o)}94%{opacity:var(--o)}100%{transform:translate(var(--dx),' + Math.round(H * 1.14) + 'px) rotate(var(--rot));opacity:0}}' +
    '.xm-gust{position:fixed;height:' + Math.max(1, Math.round(2 * S)) + 'px;border-radius:2px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.65),rgba(255,255,255,0));animation:xm-gust var(--t) linear forwards;opacity:0}' +
    '@keyframes xm-gust{0%{transform:translateX(0);opacity:0}15%{opacity:var(--o)}85%{opacity:var(--o)}100%{transform:translateX(' + Math.round(W * 1.5) + 'px) translateY(var(--dy));opacity:0}}' +
    '@keyframes xm-sky{0%{opacity:0}12%{opacity:1}' + Math.round((T - 2) / (T + 3) * 100) + '%{opacity:1}100%{opacity:0}}' +
    '@keyframes xm-sway{0%,100%{opacity:.55}50%{opacity:1}}' +
    '</style>';
  // dark storm sky, plus a white-out haze low down that pulses with the gusts
  out += '<div style="position:fixed;inset:0;background:linear-gradient(180deg,rgba(28,38,58,' + BLIZ_DARK + ') 0%,rgba(60,76,102,' + (BLIZ_DARK * 0.8).toFixed(2) + ') 55%,rgba(200,214,232,' + (BLIZ_DARK * 0.55).toFixed(2) + ') 100%);animation:xm-sky ' + (T + 3) + 's ease-in-out forwards"></div>';
  out += '<div style="position:fixed;inset:0;background:radial-gradient(ellipse at 30% 70%,rgba(235,242,250,.32),rgba(235,242,250,0) 70%);animation:xm-sky ' + (T + 3) + 's ease-in-out forwards"><div style="position:absolute;inset:0;background:inherit;animation:xm-sway 2.3s ease-in-out infinite"></div></div>';
  out += '<canvas id="xmBzSnow" width="' + W + '" height="' + H + '" style="position:fixed;left:0;top:0;width:' + W + 'px;height:' + H + 'px"></canvas>';
  var fl = [];
  for (i = 0; i < BLIZ_FLAKES; i++) {   // big art flakes tumbling in the wind
    var f = { sz: Math.round(rnd(16, 46) * S) };
    fl.push(f);
    out += '<div class="xm-bz" style="left:' + rnd(-55, 95).toFixed(1) + '%;animation-delay:' + rnd(0, T - 2).toFixed(2) + 's;--t:' + rnd(2.6, 4.4).toFixed(2) + 's;--dx:' + Math.round(rnd(800, 1400) * S) + 'px;--rot:' + Math.round(rnd(360, 900)) + 'deg;--o:.95">' + flakeHtml(f.sz) + '</div>';
  }
  for (i = 0; i < 70; i++) {   // wind streaks
    out += '<div class="xm-gust" style="left:' + rnd(-45, -10).toFixed(1) + '%;top:' + rnd(2, 96).toFixed(1) + '%;width:' + Math.round(rnd(120, 380) * S) + 'px;animation-delay:' + rnd(0.5, T - 1).toFixed(2) + 's;--t:' + rnd(0.9, 1.7).toFixed(2) + 's;--dy:' + Math.round(rnd(20, 90) * S) + 'px;--o:' + rnd(0.3, 0.7).toFixed(2) + '"></div>';
  }
  stage(out + '<div class="xm-sub" id="xmSub" style="top:8%;font-size:' + Math.round(64 * S) + 'px;-webkit-text-stroke-color:#0d2140;text-shadow:0 5px 0 #0d2140,0 0 ' + Math.round(30 * S) + 'px rgba(200,225,255,.9)">🌨 ' + esc(viewerName) + ' called a BLIZZARD! 🌨</div>');
  // the thick small snow is drawn on one canvas: BLIZ_DOTS dots always in the air, blown sideways in gusts
  var cv = document.getElementById("xmBzSnow"), cx = cv && cv.getContext ? cv.getContext("2d") : null;
  if (cx) {
    var dots = [], tStart = performance.now(), last = tStart;
    var newDot = function (anywhere) {
      var far = Math.random();
      return { x: anywhere ? rnd(-W * 0.3, W) : rnd(-W * 0.5, W * 0.9), y: anywhere ? rnd(-H, H) : rnd(-H * 0.3, -10),
               r: Math.max(1.2, (1.2 + far * 3.8) * S), vy: (260 + far * 380) * S, vx: (420 + far * 520) * S, a: 0.35 + far * 0.6, ph: rnd(0, 6.28) };
    };
    for (i = 0; i < BLIZ_DOTS; i++) dots.push(newDot(true));
    (function frame(ts) {
      if (window.__xmRun !== myRun) return;
      var el = (ts - tStart) / 1000, dt = Math.min(0.05, (ts - last) / 1000); last = ts;
      var fade = Math.min(1, el / 1.5) * Math.max(0, Math.min(1, (T + 2.5 - el) / 2.5));   // ramp in, then die down after T
      var gust = 1 + 0.55 * Math.sin(el * 0.9) + 0.3 * Math.sin(el * 2.3 + 1);
      cx.clearRect(0, 0, W, H);
      cx.fillStyle = "#fff";
      for (var d = 0; d < dots.length; d++) {
        var p = dots[d];
        p.x += p.vx * gust * dt; p.y += p.vy * dt + Math.sin(el * 3 + p.ph) * 30 * S * dt;
        if (p.y > H + 10 || p.x > W + 20) { if (el < T) dots[d] = newDot(false); else { p.y = H * 3; continue; } }
        cx.globalAlpha = p.a * fade;
        cx.beginPath(); cx.ellipse(p.x, p.y, p.r * (1 + 0.5 * gust), p.r, 0.35, 0, 6.283); cx.fill();
      }
      if (el < T + 3) requestAnimationFrame(frame); else cx.clearRect(0, 0, W, H);
    })(tStart);
  }
  blizzardSound(now(), T + 2);
  setTimeout(function () { document.getElementById("xmSub").classList.add("show"); }, 400);
  setTimeout(function () { document.getElementById("xmSub").classList.remove("show"); }, 6000);
  return (T + 4) * 1000;
}

function splatSvg() {
  if (ART.splat) return '<img src="' + ART.splat + '" style="width:100%;height:100%;display:block;filter:drop-shadow(0 8px 10px rgba(93,134,168,.55))" alt="">';
  var blobs = '';
  for (var i = 0; i < 16; i++) {
    var a = (i / 16) * Math.PI * 2, d = rnd(120, 300);
    blobs += '<circle cx="' + (450 + Math.cos(a) * d * 1.2).toFixed(0) + '" cy="' + (350 + Math.sin(a) * d * 0.85).toFixed(0) + '" r="' + rnd(26, 70).toFixed(0) + '"/>';
  }
  var drips = '';
  for (var j = 0; j < 7; j++) {
    var x = 250 + j * 65 + rnd(-15, 15);
    drips += '<rect x="' + x.toFixed(0) + '" y="360" width="' + rnd(22, 36).toFixed(0) + '" height="' + rnd(110, 250).toFixed(0) + '" rx="14"/>';
  }
  return '<svg viewBox="0 0 900 700" width="100%" height="100%"><defs><filter id="xmSh"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#5d86a8" flood-opacity=".55"/></filter></defs>' +
    '<g fill="#f6fbff" filter="url(#xmSh)"><ellipse cx="450" cy="350" rx="260" ry="190"/>' + blobs + drips + '</g></svg>';
}

function runSnowball() {
  stage('<div class="xm-ball" id="xmBall"></div><div class="xm-splat" id="xmSplat">' + splatSvg() + '</div>' +
        '<div class="xm-sub" id="xmSub" style="top:60%;font-size:' + Math.round(46 * S) + 'px;color:#e7f5ff;-webkit-text-stroke-color:#1a3f66;text-shadow:0 4px 0 #1a3f66">' + esc(viewerName) + ' got you!</div>');
  var ball = document.getElementById("xmBall"), splat = document.getElementById("xmSplat");
  // aim at the webcam box (CAM, top of the script); the splat is sized to cover the cam
  var hx = CAM.x * W, hy = CAM.y * H, sw = CAM.w * W * 1.1;   // 1.4 was a bit big (Thrice 2026-12-08)
  splat.style.left = hx + "px"; splat.style.top = hy + "px"; splat.style.width = sw + "px"; splat.style.height = (sw * 7 / 9) + "px";
  var subEl = document.getElementById("xmSub");
  subEl.style.top = Math.min(H * 0.9, (CAM.y + CAM.h / 2) * H + 20 * S) + "px";
  var half = subEl.offsetWidth / 2 + 20 * S;          // keep the whole line on screen
  subEl.style.left = Math.max(half, Math.min(W - half, hx)) + "px";
  var sx = -200, sy = H * 0.75, ex = hx - 75 * S, ey = hy - 75 * S, dur = 700, t0 = performance.now();
  (function step(ts) {
    var k = Math.min(1, (ts - t0) / dur), e = k * k;
    ball.style.left = (sx + (ex - sx) * k) + "px";
    ball.style.top = (sy + (ey - sy) * k - Math.sin(k * Math.PI) * H * 0.28) + "px";
    ball.style.transform = "scale(" + (0.4 + e * 0.9) + ") rotate(" + (k * 540) + "deg)";
    if (window.__xmRun !== myRun) return;
    if (k < 1) requestAnimationFrame(step);
    else {
      ball.style.display = "none"; splat.classList.add("hit"); thump(now());
      document.getElementById("xmSub").classList.add("show");
      for (var i = 0; i < 14; i++) spawn(hx, hy, flakeHtml(Math.round(rnd(24, 50) * S)), { dx: 420 * S, dyMin: -200 * S, dyMax: 260 * S });
      setTimeout(function () { splat.classList.remove("hit"); splat.style.transform = "translate(-50%,-50%) scale(1)"; splat.style.opacity = 1; splat.classList.add("melt"); document.getElementById("xmSub").classList.remove("show"); }, 3200);
    }
  })(t0);
  return 7500;
}

// DREAMBALL: the cam snowball, then snow butterflies burst out of the splat
function snowButterflySvg(sz) {
  var wing = '<path d="M30,30 C34,10 52,2 57,11 C62,20 48,31 30,32 Z" fill="url(#xmWingIce)" stroke="#9fd8ff" stroke-width="1.6"/>' +
    '<path d="M30,33 C46,33 54,43 48,51 C42,58 33,48 30,35 Z" fill="url(#xmWingIce)" stroke="#9fd8ff" stroke-width="1.6"/>' +
    '<path d="M32,30 L52,13 M32,29 L45,10 M32,31 L54,19 M32,35 L46,49" stroke="#ffffff" stroke-width="1.3" fill="none" opacity=".95"/>' +
    '<circle cx="50" cy="14" r="2.4" fill="#fff"/><circle cx="45" cy="46" r="1.8" fill="#fff"/>';
  var side = function (flip) { return '<g' + (flip ? ' transform="translate(60,0) scale(-1,1)"' : '') + '><g class="xm-wing">' + wing + '</g></g>'; };
  return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 60 60" style="overflow:visible;filter:drop-shadow(0 0 ' + Math.round(sz * 0.14) + 'px rgba(190,230,255,.95))">' +
    '<defs><radialGradient id="xmWingIce" cx="30" cy="30" r="30" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e3f5ff"/><stop offset="1" stop-color="#8fd0ff"/></radialGradient></defs>' +
    '<style>.xm-wing{transform-origin:30px 32px;animation:xm-wingbeat .26s ease-in-out infinite alternate}@keyframes xm-wingbeat{from{transform:scaleX(1)}to{transform:scaleX(.22)}}</style>' +
    side(false) + side(true) +
    '<ellipse cx="30" cy="33" rx="2.4" ry="13" fill="#eaf8ff"/><path d="M29,21 Q25,13 21,12 M31,21 Q35,13 39,12" stroke="#eaf8ff" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>';
}
function snowButterfly(x, y, i, n) {
  if (!stageEl) return;
  var sz = Math.round(rnd(70, 150) * S), el = document.createElement("div");
  el.style.cssText = "position:absolute;left:0;top:0;z-index:5;pointer-events:none;will-change:transform,opacity";
  el.innerHTML = snowButterflySvg(sz);
  var wings = el.querySelectorAll(".xm-wing"), speed = rnd(0.2, 0.34), start = -rnd(0, 0.4);
  for (var w = 0; w < wings.length; w++) { wings[w].style.animationDuration = speed.toFixed(2) + "s"; wings[w].style.animationDelay = start.toFixed(2) + "s"; }
  stageEl.appendChild(el);
  // fan out in every direction, then drift upward, leaning toward the middle of the screen
  var a = (i / n) * Math.PI * 2 + rnd(-0.3, 0.3), r = rnd(220, 520) * S;
  var toMid = (W / 2 - x) * rnd(0.05, 0.45), rise = rnd(260, 620) * S;
  var sway = rnd(30, 80) * S, phase = rnd(0, 6.28), life = rnd(3800, 5200), t0 = performance.now(), lastDust = 0, px = x;
  (function fly(ts) {
    if (window.__xmRun !== myRun) return;
    var k = Math.max(0, Math.min(1, (ts - t0) / life)), burst = 1 - Math.pow(1 - Math.min(1, k * 2.2), 3);
    var bx = x + Math.cos(a) * r * burst + toMid * k + Math.sin(k * 11 + phase) * sway * k;
    var by = y + Math.sin(a) * r * 0.6 * burst - rise * k * k + Math.sin(k * 23 + phase) * 14 * S;
    var tilt = Math.max(-35, Math.min(35, (bx - px) * 5));
    px = bx;
    el.style.transform = "translate(" + (bx - sz / 2).toFixed(1) + "px," + (by - sz / 2).toFixed(1) + "px) rotate(" + tilt.toFixed(1) + "deg) scale(" + Math.min(1, 0.2 + k * 6).toFixed(2) + ")";
    el.style.opacity = k < 0.75 ? 1 : (1 - k) / 0.25;
    if (ts - lastDust > 170 && k < 0.8) { lastDust = ts; snowDust(bx, by + sz * 0.2); }
    if (k < 1) requestAnimationFrame(fly);
    else if (el.parentNode) el.parentNode.removeChild(el);
  })(t0);
}
function snowDust(x, y) {            // the sparkle trail behind a butterfly
  if (!stageEl) return;
  var d = document.createElement("div"), r = rnd(2, 4.5) * S;
  d.style.cssText = "position:absolute;left:" + (x + rnd(-10, 10) * S).toFixed(1) + "px;top:" + y.toFixed(1) + "px;width:" + (2 * r).toFixed(1) + "px;height:" + (2 * r).toFixed(1) +
    "px;border-radius:50%;background:#fff;box-shadow:0 0 " + (r * 3).toFixed(0) + "px #bfe6ff;transition:transform .9s ease-in,opacity .9s ease-in";
  stageEl.appendChild(d);
  window.setTimeout(function () { d.style.transform = "translateY(" + (40 * S).toFixed(0) + "px) scale(.2)"; d.style.opacity = 0; }, 30);
  window.setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 950);
}
function runDreamball() {
  runSnowball();
  var hx = CAM.x * W, hy = CAM.y * H, n = 18;
  setTimeout(function () {
    for (var i = 0; i < n; i++) (function (i) { setTimeout(function () { snowButterfly(hx, hy, i, n); }, i * 55); })(i);
    if (ac) [1568, 1976, 2349, 2637, 3136, 3951].forEach(function (f, i) { candyTick(now() + 0.12 + i * 0.13, f, 0.09, 0.5); });
  }, 800);
  return 7500;
}

// CANES: built-in candy sounds, timed to each cane hitting the ground
var CANE_SOUND = 1.0;               // 0 to 1: how loud the landing / breaking sounds are (on top of VOLUME)
var caneNoise = null, lastCaneSound = 0;
function caneSoundOk(t, gap) {       // many canes land at once: skip sounds that would pile up
  if (!ac || CANE_SOUND <= 0) return false;
  if (t - lastCaneSound < gap) return false;
  lastCaneSound = t; return true;
}
function candyTick(t, f, vol, dec) { // a short glassy tick, the sound of hard candy
  var o = ac.createOscillator(), g = ac.createGain();
  o.type = "sine"; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.92, t + dec);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol * VOLUME * CANE_SOUND, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0003, t + dec);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + dec + 0.03);
}
function noiseHit(t, type, freq, q, vol, dec) {
  if (!caneNoise) caneNoise = noiseBuf(0.25);
  var src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = caneNoise; f.type = type; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol * VOLUME * CANE_SOUND, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0003, t + dec);
  src.connect(f); f.connect(g); g.connect(bus); src.start(t, rnd(0, 0.15)); src.stop(t + dec + 0.03);
}
function caneClink(t, power) {       // a cane lands and survives: a bright little clink
  if (!caneSoundOk(t, 0.05)) return;
  var f = rnd(2200, 3300);
  candyTick(t, f, 0.16 * power, 0.12);
  candyTick(t + 0.004, f * 1.52, 0.06 * power, 0.08);
  noiseHit(t, "highpass", 4500, 0.7, 0.1 * power, 0.025);
}
function caneCrack(t) {              // a cane snaps: a dry brittle crack, then bits skittering on the floor
  if (!caneSoundOk(t, 0.035)) return;
  // the snap: a fast run of sharp clicks (hard candy splitting), loudest first
  var at = t, k = Math.round(rnd(4, 7));
  for (var i = 0; i < k; i++) {
    var v = 0.7 * Math.pow(0.72, i);
    noiseHit(at, "bandpass", rnd(2600, 5200), 1.6, v, rnd(0.004, 0.009));
    at += rnd(0.004, 0.014);
  }
  // the hard "tok" of the stick giving way: short, dry, no ring
  candyTick(t, rnd(1300, 1800), 0.16, 0.025);
  noiseHit(t, "lowpass", 1400, 0.8, 0.18, 0.02);
  // pieces and crumbs ticking on the floor
  var bits = Math.round(rnd(4, 8));
  for (var j = 0; j < bits; j++) noiseHit(t + rnd(0.07, 0.38), "highpass", rnd(4000, 6500), 0.9, rnd(0.05, 0.14), rnd(0.003, 0.007));
}

// pieces of a broken cane: [path, center x, center y] in the cane's 40x40 box
var CANE_BITS = [
  ["M12,17 L12,14 Q12,5 20,5 Q28,5 28,13", 20, 10],
  ["M12,18 L12,26", 12, 22],
  ["M12,28 L12,36", 12, 32]
];
// the same 3 pieces cut from the cane picture: [part of the picture shown (top, bottom), center x, center y]
var CANE_ART_BITS = [
  [[0, 0.4], 20, 8],
  [[0.4, 0.7], 14.6, 22],
  [[0.7, 1], 14.6, 34]
];
function caneBitSvg(sz, bit) {
  var tx = 20 - bit[1], ty = 20 - bit[2];
  if (typeof bit[0] !== "string") {  // a piece of the picture
    var k = sz / 40, d = ART_SIZE.cane || [90, 160], w = sz * d[0] / d[1];
    return '<div style="width:' + sz + 'px;height:' + sz + 'px;position:relative"><img src="' + ART.cane + '" style="position:absolute;height:' + sz + 'px;width:' + w.toFixed(1) +
      'px;left:' + ((sz - w) / 2 + tx * k).toFixed(1) + 'px;top:' + (ty * k).toFixed(1) + 'px;clip-path:inset(' + Math.round(bit[0][0] * 100) + '% 0 ' + Math.round((1 - bit[0][1]) * 100) + '% 0)" alt=""></div>';
  }
  return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 40 40" style="overflow:visible"><g transform="translate(' + tx + ',' + ty + ')">' +
    '<path d="' + bit[0] + '" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="' + bit[0] + '" fill="none" stroke="#d6212b" stroke-width="6" stroke-linecap="round" stroke-dasharray="5 5"/></g></svg>';
}

function runCanes() {
  var n = Math.round(40 * Math.min(1.5, S + 0.3));
  var BREAK = 1.0;                   // share of canes that snap when they land (1 = every cane breaks and feeds the snow pile)
  var CANE_MIN = 40, CANE_MAX = 75;  // cane size in px at 1920 wide (x1.33 on the 2560 canvas)
  var G = 2300 * S, VMAX = 1250 * S, END = 9.0;  // gravity, top falling speed, when the rest fade out (seconds)
  stage('<div class="xm-sub" id="xmSub" style="top:10%;font-size:' + Math.round(56 * S) + 'px">' + esc(viewerName) + ' made it rain candy canes!</div>');
  setTimeout(function () { document.getElementById("xmSub").classList.add("show"); }, 150);
  setTimeout(function () { document.getElementById("xmSub").classList.remove("show"); }, 4800);

  var bodies = [];
  function add(html, sz, x, y, vx, vy, rot, vr, kind, wait) {
    var el = document.createElement("div");
    el.style.cssText = "position:absolute;left:0;top:0;width:" + sz + "px;height:" + sz + "px;will-change:transform,opacity;line-height:0";
    el.innerHTML = html;
    var b = { el: el, sz: sz, x: x, y: y, vx: vx, vy: vy, rot: rot, vr: vr, kind: kind, wait: wait, hits: 0, rest: 0, life: 0, fade: 0 };
    place(b); if (wait > 0) el.style.opacity = 0;
    stageEl.appendChild(el); bodies.push(b); return b;
  }
  function place(b) { b.el.style.transform = "translate(" + (b.x - b.sz / 2).toFixed(1) + "px," + (b.y - b.sz / 2).toFixed(1) + "px) rotate(" + b.rot.toFixed(1) + "deg)"; }

  for (var i = 0; i < n; i++) {
    var sz = Math.round(rnd(CANE_MIN, CANE_MAX) * S);   // smaller than before (60-120) so they sit next to the Stream Avatars
    var c = add(caneSvg(sz), sz, rnd(0.02, 0.98) * W, -sz, rnd(-70, 70) * S, rnd(80, 380) * S, rnd(0, 360), rnd(-260, 260), "cane", rnd(0, 3.2));
    c.breaks = Math.random() < BREAK;
  }

  function snap(b) {                 // swap the cane for 3 flying pieces and a puff of candy dust
    var rad = b.rot * Math.PI / 180, cs = Math.cos(rad), sn = Math.sin(rad), k = b.sz / 40;
    (ART.cane ? CANE_ART_BITS : CANE_BITS).forEach(function (bit) {
      var ox = (bit[1] - 20) * k, oy = (bit[2] - 20) * k;
      var p = add(caneBitSvg(b.sz, bit), b.sz, b.x + ox * cs - oy * sn, b.y + ox * sn + oy * cs,
                  b.vx * 0.4 + rnd(-260, 260) * S, -rnd(380, 720) * S, b.rot, rnd(-720, 720), "bit", 0);
      p.floorPad = b.sz * 0.12;
    });
    for (var d = 0; d < 7; d++) {
      var ds = Math.round(rnd(5, 11) * S);
      var dust = add('<div style="width:' + ds + 'px;height:' + ds + 'px;border-radius:50%;background:' + pick(["#fff", "#d6212b", "#ff8fa0"]) + '"></div>',
                     ds, b.x + rnd(-b.sz * 0.3, b.sz * 0.3), H - ds, rnd(-320, 320) * S, -rnd(200, 560) * S, 0, 0, "dust", 0);
      dust.floorPad = ds / 2; dust.color = dust.el.firstChild.style.background;
    }
    b.el.parentNode && b.el.parentNode.removeChild(b.el); b.dead = true;
  }

  function settle(b) {               // crumbs and broken bits sink into the snow pile
    if (b.kind === "dust") { pileAdd(b.x, PILE_DUST * (b.sz / S) / 8); if (b.color && !/fff|255, 255, 255/.test(b.color) && Math.random() < 0.25) pileSpeck(b.x, pick(SPECK_COLORS)); }
    else if (b.kind === "bit") { pileAdd(b.x, PILE_DUST * 2); if (Math.random() < 0.5) pileSpeck(b.x + rnd(-b.sz * 0.3, b.sz * 0.3), pick(SPECK_COLORS)); }
  }

  var tStart = performance.now(), last = tStart, ac0 = now();
  (function step(ts) {
    if (window.__xmRun !== myRun) return;
    var dt = Math.min(0.05, (ts - last) / 1000), el = (ts - tStart) / 1000; last = ts;
    var alive = 0;
    bodies.forEach(function (b) {
      if (b.dead) return;
      alive++;
      if (b.wait > 0) { b.wait -= dt; if (b.wait <= 0) b.el.style.opacity = 1; else return; }
      b.life += dt;
      var floor = H - pileAt(b.x) - (b.floorPad != null ? b.floorPad : b.sz * 0.32);
      if (b.rest) {                  // lying still on the ground
        b.vx *= Math.pow(0.02, dt); b.x += b.vx * dt;
        if (b.kind === "cane") {
          var target = Math.round((b.rot - 90) / 180) * 180 + 90;   // tip over onto its side
          b.rot += (target - b.rot) * Math.min(1, dt * 8);
          b.y += (H - pileAt(b.x) - b.sz * 0.28 - b.y) * Math.min(1, dt * 8);
        } else b.y = floor;
      } else {
        b.vy = Math.min(VMAX, b.vy + G * dt);
        b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt;
        if (b.y >= floor && b.vy > 0) {
          b.y = floor; b.hits++;
          var t = ac0 + el, power = Math.min(1, b.vy / VMAX);
          if (b.kind === "cane" && b.hits === 1 && b.breaks) { caneCrack(t); snap(b); return; }
          if (b.kind === "cane") caneClink(t, power * (b.hits === 1 ? 1 : 0.5));
          else if (b.kind === "bit" && b.hits === 1) caneClink(t, power * 0.35);
          b.vy = -b.vy * (b.kind === "dust" ? 0.25 : 0.38); b.vx *= 0.6; b.vr *= 0.5;
          if (Math.abs(b.vy) < 140 * S || b.hits >= 3) { b.rest = 1; b.vy = 0; settle(b); }
        }
      }
      // fade: dust and pieces fade soon after landing, whole canes stay until the end
      var fadeAt = b.kind === "dust" ? (b.rest ? 0.2 : 99) : b.kind === "bit" ? (b.rest ? 1.6 : 99) : 99;
      if (b.rest) b.fade += dt;
      if ((b.rest && b.fade > fadeAt) || el > END) {
        var o = parseFloat(b.el.style.opacity || 1) - dt * 1.6;
        b.el.style.opacity = Math.max(0, o);
        if (o <= 0) { b.el.parentNode && b.el.parentNode.removeChild(b.el); b.dead = true; return; }
      }
      place(b);
    });
    if (alive > 0) requestAnimationFrame(step);
  })(tStart);
  return 10500;
}

/* ---------- Ornament tree memory (kept in this overlay's own browser storage) ---------- */
var TREE_KEY = "xmTree.v1", TREE_MAX = 400;
var TREE_DAY_HOUR = 5;                         // the daily tree starts fresh at 5 AM, so a late stream stays on one tree
var TREE_DROP_BEFORE = 1796747547827;           // Thrice's test ornaments hung before this time are removed (2026-12-08)
function treeLoad() {
  var a;
  try { a = JSON.parse(window.localStorage.getItem(TREE_KEY) || "[]"); } catch (e) { a = []; }
  if (!Array.isArray(a)) a = [];
  var kept = a.filter(function (o) { return !(o && String(o.n).toLowerCase() === "thricethethird" && (o.t || 0) < TREE_DROP_BEFORE); });
  if (kept.length !== a.length) treeSave(kept);
  return kept;
}
function treeDayStart() {
  var d = new Date();
  if (d.getHours() < TREE_DAY_HOUR) d.setDate(d.getDate() - 1);
  d.setHours(TREE_DAY_HOUR, 0, 0, 0);
  return d.getTime();
}
function treeSave(a) {
  try { window.localStorage.setItem(TREE_KEY, JSON.stringify(a.slice(-TREE_MAX))); return true; } catch (e) { return false; }
}

function runOrnament() {
  var x = Math.round(rnd(W * 0.2, W * 0.8)), size = Math.round(190 * S), len = Math.round(H * rnd(0.22, 0.4));
  var color = pick(ORN_COLORS);
  var list = treeLoad(); list.push({ n: String(viewerName).slice(0, 40), c: color, t: Date.now() }); treeSave(list);
  stage('<style>@keyframes xm-swing{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}' +
        '@keyframes xm-drop{from{transform:translateY(-' + (len + size + 40) + 'px)}60%{transform:translateY(14px)}to{transform:translateY(0)}}' +
        '@keyframes xm-up{to{transform:translateY(-' + (len + size + 80) + 'px);opacity:0}}</style>' +
        '<div id="xmOrn" style="position:fixed;left:' + (x - size) + 'px;top:0;width:' + (size * 2) + 'px;animation:xm-drop .9s ease-out forwards">' +
        '<div style="transform-origin:50% 0;animation:xm-swing 1.4s ease-in-out infinite alternate;display:flex;flex-direction:column;align-items:center">' +
        '<div style="width:4px;height:' + len + 'px;background:linear-gradient(#e8b83a,#b88a16)"></div>' + ornSvg(size, color) +
        '<div style="margin-top:6px;padding:4px 18px;border-radius:30px;background:#fff7d6;border:4px solid #d9a82e;color:#8a1019;font-size:' + Math.round(38 * S) + 'px;white-space:nowrap">' + esc(viewerName) + '</div>' +
        '</div></div>');
  var el = document.getElementById("xmOrn");
  var sp = setInterval(function () { var r = el.getBoundingClientRect(); spawn(r.left + r.width / 2 + rnd(-size / 2, size / 2), r.top + len + size * 0.5 + rnd(-size / 3, size / 3), sparkHtml(Math.round(rnd(22, 40) * S)), { dx: 50 * S, dyMin: 20 * S, dyMax: 90 * S }); }, 220);
  setTimeout(function () { clearInterval(sp); }, 6200);
  setTimeout(function () { el.style.animation = "xm-up .8s ease-in forwards"; }, 6600);
  return 8200;
}

/* ---------- TREE: every ornament ever hung, together on one big tree ---------- */
function hash01(i, salt) { var x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453; return x - Math.floor(x); }

function runTree(allTime) {
  var list = treeLoad(), since = treeDayStart();
  if (!allTime) list = list.filter(function (o) { return (o.t || 0) >= since; });
  var N = list.length;
  var top = Math.round(H * 0.16), bot = Math.round(H * 0.86), cx = Math.round(W / 2);
  var th = bot - top, halfBase = th * 0.5;
  function halfAt(y) { return halfBase * (y - top) / th; }
  var TIERS = [[0, 0.42], [0.25, 0.72], [0.52, 1]];
  function visHalf(y) {               // how wide the green really is at height y (the tiers notch in)
    var best = 0;
    TIERS.forEach(function (tp) {
      var y0 = top + th * tp[0], y1 = top + th * tp[1];
      if (y >= y0 && y <= y1) best = Math.max(best, halfAt(y1) * 1.04 * (y - y0) / (y1 - y0));
    });
    return best;
  }
  // The tree picture: its green part (tip to the lowest branches) is TREE_FOLIAGE of its height, widest at TREE_WIDEST.
  var TREE_FOLIAGE = 0.80, TREE_WIDEST = 0.71, treeImg = '';
  if (ART.tree) {
    top = Math.round(H * 0.19); bot = Math.round(H * 0.75); th = bot - top;   // star below the title, pot above the "Newest" line
    var tiH = th / TREE_FOLIAGE, tdim = ART_SIZE.tree || [652, 930], tiW = tiH * tdim[0] / tdim[1];
    halfBase = tiW / 2;
    visHalf = function (y) { if (y < top || y > bot) return 0; return halfBase * 0.88 * Math.min(1, (y - top) / (tiH * TREE_WIDEST)); };
    treeImg = '<img src="' + ART.tree + '" style="position:fixed;left:' + Math.round(cx - tiW / 2) + 'px;top:' + top + 'px;width:' + Math.round(tiW) + 'px;height:' + Math.round(tiH) + 'px" alt="">';
  }

  // tree body: three stacked tiers + trunk + star
  var tiers = '', tierFill = ["#1a7a3c", "#16692f", "#125a28"];
  TIERS.forEach(function (tp, k) {
    var y0 = top + th * tp[0], y1 = top + th * tp[1], hw = halfAt(y1) * 1.04;
    tiers += '<path d="M' + cx + ',' + y0 + ' L' + (cx + hw) + ',' + y1 + ' Q' + cx + ',' + (y1 + th * 0.05) + ' ' + (cx - hw) + ',' + y1 + ' Z" fill="' + tierFill[k] + '" stroke="#0b3d1c" stroke-width="' + Math.round(4 * S) + '"/>';
  });
  var tw = Math.round(th * 0.09);
  var trunk = '<rect x="' + (cx - tw / 2) + '" y="' + (bot - th * 0.01) + '" width="' + tw + '" height="' + Math.round(th * 0.09) + '" rx="' + Math.round(6 * S) + '" fill="#6b3d1f"/>';
  // garland lights
  var lights = '';
  for (var g = 0; g < 46; g++) {
    var ly = top + th * (0.12 + 0.86 * hash01(g, 7)), lw = visHalf(ly) * 0.85, lx = cx + (hash01(g, 9) * 2 - 1) * lw;
    lights += '<circle class="xm-light" cx="' + lx.toFixed(0) + '" cy="' + ly.toFixed(0) + '" r="' + Math.round(5 * S) + '" fill="' + ["#fff3a8", "#ffd0d0", "#bfe6ff"][g % 3] + '" style="animation-delay:' + (hash01(g, 3) * 1.6).toFixed(2) + 's"/>';
  }
  var svg = treeImg + '<svg width="' + W + '" height="' + H + '" style="position:fixed;left:0;top:0">' + (ART.tree ? '' : trunk + tiers) + lights + '</svg>';
  var starSz = Math.round((ART.star ? 95 : 130) * S);
  var star = ART.star
    ? '<div class="xm-star" style="left:' + cx + 'px;top:' + Math.round(top - starSz * 1.02) + 'px;transform-origin:50% 100%"><img src="' + ART.star + '" style="width:' + starSz + 'px;display:block;filter:drop-shadow(0 0 ' + Math.round(18 * S) + 'px rgba(255,220,90,.9))" alt=""></div>'
    : '<div class="xm-star" style="left:' + cx + 'px;top:' + (top - starSz * 0.42) + 'px;font-size:' + starSz + 'px">★</div>';

  // ornament slots: spread evenly inside the tree, then shuffled so a small tree still looks full
  var ornHtml = '', names = {}, people = 0, pos = [], showTags = true, popSpan = 0, zoomZ = 2;
  list.forEach(function (o) { var k = String(o.n).toLowerCase(); if (!names[k]) { names[k] = 1; people++; } });
  if (N > 0) {
    var area = halfBase * th, sp = Math.max(30 * S, Math.min(150 * S, Math.sqrt(area * 0.72 / N)));
    var slots = [], row = 0;
    for (var y = top + sp * 1.1; y < bot - sp * 0.35; y += sp * 0.86, row++) {
      var hw = visHalf(y) - sp * 0.45; if (hw < 0) continue;
      var n = Math.max(1, Math.floor((hw * 2) / sp) + 1), step = n > 1 ? (hw * 2) / (n - 1) : 0;
      for (var j = 0; j < n; j++) slots.push({ x: n > 1 ? cx - hw + j * step : cx, y: y });
    }
    slots.forEach(function (s, i) { s.k = hash01(i, 1); s.x += (hash01(i, 2) - 0.5) * sp * 0.25; s.y += (hash01(i, 4) - 0.5) * sp * 0.2; });
    slots.sort(function (a, b) { return a.k - b.k; });
    while (slots.length < N) { var r = slots.length, ry = top + th * (0.3 + 0.65 * hash01(r, 6)); slots.push({ x: cx + (hash01(r, 5) * 2 - 1) * visHalf(ry) * 0.8, y: ry }); }
    var osz = Math.round(sp * 0.78);
    showTags = N <= 30;
    // small trees: big readable tags; big trees: tiny tags that only show during the zoom tour
    zoomZ = Math.max(1.8, Math.min(4, Math.sqrt(N) / 3.2));
    var fs = showTags ? Math.max(13, Math.round(osz * 0.24)) : Math.max(4, Math.round(26 * S / zoomZ));
    popSpan = Math.min(6, 1 + N * 0.12);
    list.forEach(function (o, i) {
      var s = slots[i], newest = i === N - 1;
      pos.push({ x: s.x, y: s.y, i: i });
      ornHtml += '<div class="xm-tro' + (newest ? ' xm-new' : '') + '" style="left:' + s.x.toFixed(0) + 'px;top:' + s.y.toFixed(0) + 'px;animation-delay:' + (0.6 + popSpan * i / N).toFixed(2) + 's">' +
        ornSvg(osz, o.c) + '<div class="xm-tag' + (showTags ? ' on' : '') + '" id="xmTag' + i + '" style="font-size:' + fs + 'px">' + esc(o.n) + '</div></div>';
    });
  }

  // names panel when there are too many for tags
  var panel = '';
  if (N > 30) {
    var recent = list.slice(-24).reverse().map(function (o) { return esc(o.n); });
    panel = '<div class="xm-panel" style="font-size:' + Math.round(26 * S) + 'px"><div style="font-size:1.2em;margin-bottom:.4em">Hung lately</div>' + recent.join('<br>') + (N > 24 ? '<div style="opacity:.75;margin-top:.4em">+ ' + (N - 24) + ' more</div>' : '') + '</div>';
  }
  var title = N ? (allTime ? 'All-time tree: ' : "Today's tree: ") + N + ' ornament' + (N === 1 ? '' : 's') + ' from ' + people + (people === 1 ? ' person' : ' people') : (allTime ? 'Our tree is waiting for its first ornament!' : "Today's tree is waiting for its first ornament!");
  var sub = N ? 'Newest: ' + esc(list[N - 1].n) : 'Redeem "Hang an Ornament" to add one';

  stage('<style>' +
    '.xm-treewrap{position:fixed;inset:0;opacity:0;animation:xm-in 1s ease-out forwards}' +
    '@keyframes xm-in{to{opacity:1}}.xm-treewrap.out{animation:xm-outfade 1.2s ease-in forwards}@keyframes xm-outfade{from{opacity:1}to{opacity:0}}' +
    '.xm-light{animation:xm-blink 1.6s ease-in-out infinite alternate}@keyframes xm-blink{from{opacity:.25}to{opacity:1}}' +
    '.xm-star{position:fixed;transform:translate(-50%,0);color:#ffd84a;line-height:1;text-shadow:0 0 30px rgba(255,220,90,.95);animation:xm-starp 1.2s ease-in-out infinite alternate}' +
    '@keyframes xm-starp{from{transform:translate(-50%,0) scale(.92) rotate(-4deg)}to{transform:translate(-50%,0) scale(1.06) rotate(4deg)}}' +
    '.xm-tro{position:fixed;transform:translate(-50%,-50%) scale(0);display:flex;flex-direction:column;align-items:center;animation:xm-hang .6s cubic-bezier(.2,1.6,.4,1) forwards}' +
    '@keyframes xm-hang{to{transform:translate(-50%,-50%) scale(1)}}' +
    '.xm-new>:first-child{filter:drop-shadow(0 0 ' + Math.round(14 * S) + 'px #fff6b0) drop-shadow(0 0 ' + Math.round(26 * S) + 'px #ffd84a)}' +
    '.xm-tag{margin-top:-.2em;padding:0 .45em;border-radius:1em;background:#fff7d6;border:1px solid #d9a82e;color:#8a1019;white-space:nowrap;font-family:Arial,sans-serif;font-weight:bold;opacity:0;transition:opacity .5s}' +
    '.xm-tag.on{opacity:1}' +
    '.xm-zoom{position:fixed;left:0;top:0;width:' + W + 'px;height:' + H + 'px;transform-origin:0 0;transition:transform 1.3s ease-in-out}' +
    '.xm-panel{position:fixed;right:3%;top:20%;padding:.6em 1em;border-radius:.6em;background:rgba(10,40,20,.78);border:3px solid #d9a82e;color:#fff7d6;font-family:Arial,sans-serif;font-weight:bold;line-height:1.35}' +
    '</style><div class="xm-treewrap" id="xmTree"><div class="xm-zoom" id="xmZoom">' + svg + star + ornHtml + '</div>' + panel +
    '<div class="xm-sub show" style="top:2.5%;font-size:' + Math.round(60 * S) + 'px">' + title + '</div>' +
    '<div class="xm-sub show" style="top:90%;font-size:' + Math.round(40 * S) + 'px">' + sub + '</div></div>');

  // ZOOM TOUR (big trees): glide down the tree, zooming in on one patch at a time so every name gets read
  var total = 25200;
  if (!showTags && N > 0) {
    var zoomEl = document.getElementById("xmZoom");
    var stops = Math.min(10, Math.max(2, Math.ceil(N / 15)));
    var z = zoomZ, panelEl = document.querySelector(".xm-panel");
    if (panelEl) { panelEl.style.transition = "opacity .6s"; setTimeout(function () { panelEl.style.opacity = 0; }, (0.6 + popSpan + 1.2) * 1000); }
    var rx = (W / 2 / z) * 0.85, ry = (H / 2 / z) * 0.78;
    var byY = pos.slice().sort(function (a, b) { return a.y - b.y || a.x - b.x; });
    var t0 = (0.6 + popSpan + 1.2) * 1000, STOP = 3400;
    function tagsNear(c, on) {
      pos.forEach(function (p) {
        if (Math.abs(p.x - c.x) < rx && Math.abs(p.y - c.y) < ry) { var t = document.getElementById("xmTag" + p.i); if (t) t.classList.toggle("on", on); }
      });
    }
    var prev = null;
    for (var k = 0; k < stops; k++) (function (kk) {
      var c = byY[Math.min(N - 1, Math.floor((kk + 0.5) * N / stops))];
      c = { x: Math.max(cx - halfBase + rx * 0.6, Math.min(cx + halfBase - rx * 0.6, c.x)), y: c.y };
      setTimeout(function () {
        if (prev) tagsNear(prev, false);
        zoomEl.style.transform = 'translate(' + (W / 2 - c.x * z).toFixed(0) + 'px,' + (H / 2 - c.y * z).toFixed(0) + 'px) scale(' + z.toFixed(2) + ')';
        prev = c;
      }, t0 + kk * STOP);
      setTimeout(function () { tagsNear(c, true); }, t0 + kk * STOP + 1100);
    })(k);
    setTimeout(function () { if (prev) tagsNear(prev, false); zoomEl.style.transform = 'translate(0,0) scale(1)'; if (panelEl) panelEl.style.opacity = 1; }, t0 + stops * STOP);
    total = t0 + stops * STOP + 4500;
  }
  setTimeout(function () { var e = document.getElementById("xmTree"); if (e) e.classList.add("out"); }, total - 1400);
  return total;
}

function runTreeClear() {
  var list = treeLoad(), ok = true;
  try { window.localStorage.setItem(TREE_KEY + ".backup", JSON.stringify(list)); window.localStorage.removeItem(TREE_KEY); } catch (e) { ok = false; }
  stage('<div class="xm-sub show" style="top:45%">' + (ok ? 'Tree cleared (' + list.length + ' ornaments kept as a backup)' : 'Could not clear the tree') + '</div>');
  return 5000;
}

/* ---------- Snowplow: drives along the bottom and clears the pile ---------- */
var PLOW_SOUND = 0.8;              // loudness of the built-in rumble + toot (on top of VOLUME)
function plowSvg(w, h) {           // a little red plow truck facing right, yellow blade in front
  if (ART.plow) return '<img src="' + ART.plow + '" style="width:' + w + 'px;height:' + h + 'px;object-fit:contain;object-position:bottom">';   // Gemini plow truck
  return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 200 124" style="overflow:visible">' +
    '<rect x="70" y="6" width="22" height="9" rx="3" fill="#ff9a1a" class="xm-beacon"/>' +
    '<rect x="66" y="14" width="30" height="5" rx="2" fill="#555"/>' +
    '<path d="M54,19 L108,19 Q116,19 118,27 L124,58 L54,58 Z" fill="#d6212b" stroke="#7a0a12" stroke-width="3"/>' +
    '<path d="M64,27 L106,27 Q110,27 111,31 L115,50 L64,50 Z" fill="#bfe3ff" stroke="#7a0a12" stroke-width="2.5"/>' +
    '<rect x="10" y="52" width="140" height="36" rx="8" fill="#d6212b" stroke="#7a0a12" stroke-width="3"/>' +
    '<rect x="10" y="64" width="140" height="6" fill="#fff" opacity=".85"/>' +
    '<path d="M150,62 L162,66 L162,92 L150,96 Z" fill="#666" stroke="#333" stroke-width="2"/>' +
    '<path d="M160,40 Q196,52 196,82 Q196,108 160,118 L166,108 Q184,100 184,80 Q184,58 160,50 Z" fill="#f2c230" stroke="#7a5a00" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M168,56 L172,104 M178,64 L180,96" stroke="#2b2b2b" stroke-width="4" opacity=".55"/>' +
    '<g class="xm-wheel"><circle cx="44" cy="96" r="19" fill="#222"/><circle cx="44" cy="96" r="8" fill="#bbb"/><rect x="42" y="78" width="4" height="10" fill="#555"/></g>' +
    '<g class="xm-wheel"><circle cx="120" cy="96" r="19" fill="#222"/><circle cx="120" cy="96" r="8" fill="#bbb"/><rect x="118" y="78" width="4" height="10" fill="#555"/></g>' +
    '</svg>';
}
function plowSound(t, T) {
  if (!ac) return;
  var v = VOLUME * PLOW_SOUND;
  var src = ac.createBufferSource(), lp = ac.createBiquadFilter(), g = ac.createGain();   // engine rumble
  src.buffer = noiseBuf(T + 0.5); lp.type = "lowpass"; lp.frequency.value = 150;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.9 * v, t + 0.6);
  g.gain.setValueAtTime(0.9 * v, t + T - 0.8); g.gain.linearRampToValueAtTime(0.0001, t + T);
  src.connect(lp); lp.connect(g); g.connect(bus); src.start(t); src.stop(t + T + 0.4);
  var s2 = ac.createBufferSource(), bp = ac.createBiquadFilter(), g2 = ac.createGain();   // blade scraping the snow
  s2.buffer = noiseBuf(T + 0.5); bp.type = "bandpass"; bp.frequency.value = 1400; bp.Q.value = 0.8;
  g2.gain.setValueAtTime(0.0001, t); g2.gain.linearRampToValueAtTime(0.12 * v, t + 1);
  g2.gain.setValueAtTime(0.12 * v, t + T - 1); g2.gain.linearRampToValueAtTime(0.0001, t + T);
  s2.connect(bp); bp.connect(g2); g2.connect(bus); s2.start(t); s2.stop(t + T + 0.4);
  [0, 0.22].forEach(function (d) {                                                      // toot toot
    var o = ac.createOscillator(), og = ac.createGain();
    o.type = "square"; o.frequency.value = 392;
    og.gain.setValueAtTime(0.0001, t + d); og.gain.linearRampToValueAtTime(0.07 * v, t + d + 0.02);
    og.gain.setValueAtTime(0.07 * v, t + d + 0.13); og.gain.linearRampToValueAtTime(0.0001, t + d + 0.17);
    o.connect(og); og.connect(bus); o.start(t + d); o.stop(t + d + 0.2);
  });
}
function pileTop() { var m = 0; if (pile) pile.h.forEach(function (v) { if (v > m) m = v; }); return m; }
function runPlow(auto) {
  var T = 6.5, pw = Math.round((ART.plow ? 230 : 170) * S), ph = Math.round(pw * (ART.plow ? picH("plow", 100) / 100 : 0.62));
  var from = -pw, to = W + pw * 1.6;
  if (PILE_ON && !pile) pile = pileLoad();
  var had = 0;
  if (pile) pile.h.forEach(function (v) { had += v; });
  try { if (had > 0) window.localStorage.setItem(PILE_KEY + ".backup", window.localStorage.getItem(PILE_KEY) || ""); } catch (e) {}
  stage('<div id="xmBerm" style="position:absolute;left:0;bottom:0;width:0;height:0;border-radius:50% 50% 12% 12%;background:radial-gradient(circle at 40% 30%,#fff,#e6f0fa 65%,#c9daec);will-change:transform"></div>' +
        '<div id="xmPlow" style="position:absolute;left:0;bottom:' + Math.round(2 * S) + 'px;width:' + pw + 'px;height:' + ph + 'px;line-height:0;will-change:transform">' + plowSvg(pw, ph) + '</div>' +
        '<div class="xm-sub" id="xmSub" style="top:10%;font-size:' + Math.round(52 * S) + 'px">' + (auto ? 'The snow got too deep, here comes the snowplow!' : esc(viewerName) + (had > 0 ? ' called the snowplow!' : ' called the snowplow (nothing to plow yet)')) + '</div>');
  setTimeout(function () { document.getElementById("xmSub").classList.add("show"); }, 150);
  setTimeout(function () { document.getElementById("xmSub").classList.remove("show"); }, 4600);
  plowSound(now(), T);
  var plowEl = document.getElementById("xmPlow"), berm = document.getElementById("xmBerm");
  var moved = 0, t0 = performance.now(), cw = W / PILE_COLS;
  (function step(ts) {
    if (window.__xmRun !== myRun) return;
    var k = Math.min(1, (ts - t0) / 1000 / T), x = from + (to - from) * k, front = x + pw * 0.97;
    plowEl.style.transform = "translateX(" + x.toFixed(1) + "px) translateY(" + (Math.sin(ts / 70) * 1.2 * S).toFixed(1) + "px)";
    if (pile) {
      var changed = false;
      for (var i = 0; i < PILE_COLS; i++) {
        if ((i + 0.5) * cw < front - pw * 0.04 && pile.h[i] > 0) { moved += pile.h[i]; pile.h[i] = 0; changed = true; }
      }
      if (changed) {
        pile.s = pile.s.filter(function (s) { return s[0] * W > front - pw * 0.04; });
        pileDirty = true;
      }
      if (pileEl) pileEl.style.clipPath = "inset(0 0 0 " + Math.max(0, front - pw * 0.04).toFixed(1) + "px)";
    }
    var bw = moved > 0 ? (18 + Math.sqrt(moved) * 2.4) * S : 0, bh = Math.min(ph * 0.75, bw * 0.55);
    berm.style.width = bw.toFixed(1) + "px"; berm.style.height = bh.toFixed(1) + "px";
    berm.style.transform = "translateX(" + (front - bw * 0.35).toFixed(1) + "px)";
    if (k < 1) requestAnimationFrame(step); else { pileSave(); pileRender(); if (pileEl) pileEl.style.clipPath = ""; }
  })(t0);
  return (T + 1.2) * 1000;
}

// the pile fades out just before WizeBot clears the screen (the next run draws it again from storage)
function finishRun(ms) {
  setTimeout(function () { pileSave(); }, Math.max(0, ms - 600));
  setTimeout(function () { if (typeof setRefresh === "function") setRefresh(); }, ms);
}
// !snow / !canerain / !ornamentdrop / !tree: WizeBot used to start the command's Sound itself, late and not tied to the picture.
// Now the script plays the same hosted file the moment the picture starts (like !hohoho / !slay). Each command's Sound volume in WizeBot must be 0.
var CMD_SOUND = {
  snow:     "https://datas-01.wizebot.tv/files_upload/global/1040752/cmd_4214838/54ecdd65672b38b172c2e214baa3b1d0.mp3",
  canes:    "https://datas-01.wizebot.tv/files_upload/global/1040752/cmd_4214842/ebdf3f536aff4736e55d470394699f62.mp3",
  ornament: "https://datas-01.wizebot.tv/files_upload/global/1040752/cmd_4214841/e93e87adfae233bce3792b1125872d56.mp3",
  tree:     "https://datas-01.wizebot.tv/files_upload/global/1040752/cmd_4214841/4d7f2fb5df44aa1938cbb8e0408ab866.mp3"
};
var CMD_SOUND_VOLUME = 0.5;   // same as the 50 the commands had in WizeBot
function playCmdSound() {
  var u = CMD_SOUND[MODE];
  if (!u) return;
  try { var a = new Audio(u); a.volume = CMD_SOUND_VOLUME; a.play().catch(function () {}); } catch (e) {}
}
function go() {
  playCmdSound();
  var holdMs = MODE === "plow" ? (PILE_ON ? runPlow() : 100) : MODE === "tree" ? runTree(false) : MODE === "treeall" ? runTree(true) : MODE === "treeclear" ? runTreeClear() : MODE === "ornament" ? runOrnament() : MODE === "canes" ? runCanes() : MODE === "slay" ? runSleigh(true) : MODE === "snow" ? runSnow() : MODE === "blizzard" ? runBlizzard() : MODE === "snowball" ? runSnowball() : MODE === "dreamball" ? runDreamball() : runSleigh(false);
  if (PILE_ON && MODE !== "plow") {
    // too deep at the end of this run? the snowplow drives through before the screen clears
    setTimeout(function () {
      if (window.__xmRun !== myRun) return;
      if (pileTop() >= PILE_AUTO) finishRun(runPlow(true)); else finishRun(600);
    }, Math.max(0, holdMs - 600));
  } else finishRun(holdMs);
}
// picture and sound start together: wait (at most 0.9 s) until the audio engine is really running, plus the speaker delay it reports
if (ac && /^(snow|blizzard|snowball|dreamball|ornament|canes|slay|plow)$/.test(MODE)) {
  var audioWait0 = Date.now();
  (function audioPoll() {
    if (ac.state === "running" && ac.currentTime > 0) {
      var extra = Math.max(0, Math.min(400, Math.round(((ac.outputLatency || 0) + (ac.baseLatency || 0)) * 1000)));
      if (extra > 0) setTimeout(go, extra); else go();
    } else if (Date.now() - audioWait0 > 900) go();
    else { if (ac.state !== "running" && ac.resume) ac.resume(); setTimeout(audioPoll, 15); }
  })();
} else go();

})();
