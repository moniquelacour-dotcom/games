/* Echo's shared look (version 2): a dusk sky with fireflies, small icons, Echo, and the story pictures.
   Used by echo-scoops-see.html, echo-scoops.html, echo-tricks.html and echo-tricks-one.html.
   Pure drawing: no sound, no saved progress, no names. Nothing here plays or records anything. */
(function(){
"use strict";
var W = 640, H = 360;
function e(cx, cy, rx, ry, f, x){ return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (x || "") + '/>'; }
function c(cx, cy, r, f, x){ return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '"' + (x || "") + '/>'; }
function r(x, y, w, h, f, rx, xx){ if(typeof rx === "string"){ xx = rx; rx = 0; } return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"' + (xx || "") + '/>'; }
function p(d, f, s, sw, x){ return '<path d="' + d + '" fill="' + (f || "none") + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 4) + '" stroke-linecap="round" stroke-linejoin="round"' : "") + (x || "") + '/>'; }
function g(inner, x){ return '<g' + (x || "") + '>' + inner + '</g>'; }
function star(cx, cy, s, f){
  var d = "";
  for(var k = 0; k < 10; k++){ var a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? s * .45 : s; d += (k ? "L" : "M") + (cx + Math.cos(a) * rr).toFixed(1) + " " + (cy + Math.sin(a) * rr).toFixed(1); }
  return p(d + "Z", f);
}
/* a simple friendly person: base y, size, shirt, hair */
function person(cx, by, s, shirt, hair, o){
  o = o || {};
  var skin = o.skin || "#f0c39b", top = by - 62 * s;
  var arms = o.up ? p("M" + (cx - 18 * s) + " " + (top + 12 * s) + " L" + (cx - 30 * s) + " " + (top - 18 * s) + " M" + (cx + 18 * s) + " " + (top + 12 * s) + " L" + (cx + 30 * s) + " " + (top - 18 * s), "", shirt, 9 * s) : "";
  return g(arms + r(cx - 20 * s, top, 40 * s, 62 * s, shirt, 14 * s) + c(cx, top - 18 * s, 19 * s, skin) +
    p("M" + (cx - 19 * s) + " " + (top - 20 * s) + " Q" + cx + " " + (top - 52 * s) + " " + (cx + 19 * s) + " " + (top - 20 * s) + " Q" + cx + " " + (top - 33 * s) + " " + (cx - 19 * s) + " " + (top - 20 * s) + "Z", hair) +
    c(cx - 6 * s, top - 17 * s, 2.2 * s, "#2a2a3a") + c(cx + 6 * s, top - 17 * s, 2.2 * s, "#2a2a3a") +
    p("M" + (cx - 6 * s) + " " + (top - 9 * s) + " Q" + cx + " " + (top - 3 * s) + " " + (cx + 6 * s) + " " + (top - 9 * s), "", "#8a4a3a", 2 * s));
}
function tr(dx, dy, x){ return '<g transform="translate(' + dx + " " + (dy || 0) + ')">' + x + "</g>"; }
function note(x, y, s, f){ return g(e(x, y, 7 * s, 5 * s, f, ' transform="rotate(-20 ' + x + ' ' + y + ')"') + r(x + 5 * s, y - 26 * s, 2.6 * s, 26 * s, f)); }

/* ---- the six story pictures: a backdrop and six pieces, one for each sentence ---- */
var SC = {};
SC.pancakes = {
  bg: r(0, 0, W, H, "#ffd6a3") + r(0, 130, W, 70, "#ffc58a") + r(0, 198, W, 12, "#e0a666") + r(0, 210, W, 52, "#b9773a") + r(0, 262, W, 98, "#d9b27c") +
    p("M0 300H640M0 330H640", "", "#c9a06a", 3) + r(0, 210, W, 4, "#9a6030"),
  pcs: [
    r(28, 18, 150, 104, "#fff6e3", 10) + r(38, 28, 130, 84, "#9fdcff", 6) + c(103, 72, 20, "#ffd23f") + r(101, 28, 4, 84, "#fff6e3") + r(38, 70, 130, 4, "#fff6e3") +
      person(215, 204, 1.05, "#3d6fd8", "#5a3a22") + person(272, 204, .78, "#ee6c8a", "#8a4a2a"),
    p("M262 178 h122 q-8 28 -61 28 q-53 0 -61 -28Z", "#fff", "#8cc3f2", 3) + e(323, 178, 61, 9, "#e8f2fb") + e(420, 192, 12, 16, "#fff6e0", ' stroke="#d9c39a" stroke-width="2"') + e(442, 195, 12, 16, "#fff6e0", ' stroke="#d9c39a" stroke-width="2"') +
      r(480, 148, 34, 58, "#fff", 7, ' stroke="#cfd8ee" stroke-width="2"') + r(480, 168, 34, 18, "#5b9be8") + r(486, 138, 22, 14, "#5b9be8", 4),
    r(300, 150, 44, 56, "#f3e3c3", 8, ' stroke="#d9c39a" stroke-width="2"') + c(322, 178, 11, "#e0b66a") + r(300, 150, 44, 10, "#d9c39a", 4) +
      p("M318 176 L350 100", "", "#8a5a2e", 7) + p("M290 176 q33 12 66 0", "", "#fff7e0", 4),
    r(520, 204, 110, 6, "#555") + e(570, 192, 50, 11, "#2f2f2f") + e(570, 190, 42, 7, "#f6d58e") + p("M522 190 L486 182", "", "#2f2f2f", 8),
    c(552, 188, 6, "#fff4cc", ' opacity=".9"') + c(574, 186, 5, "#fff4cc", ' opacity=".9"') + c(590, 189, 4, "#fff4cc", ' opacity=".9"') + p("M560 168 l-4 -12 M580 166 l3 -12 M570 160 l0 -14", "", "#ffe08a", 3),
    e(570, 186, 44, 10, "#e8a63c") + e(570, 180, 44, 9, "#f4c25c") + e(570, 174, 40, 8, "#e8a63c") + e(570, 168, 40, 8, "#f4c25c") + r(560, 158, 18, 9, "#ffe9a0", 2) + star(615, 140, 9, "#ffd23f") + star(530, 140, 7, "#ffd23f")
  ]
};
SC.biggame = {
  bg: r(0, 0, W, H, "#8fd3ff") + e(130, 70, 70, 20, "#fff", ' opacity=".8"') + e(470, 50, 60, 16, "#fff", ' opacity=".8"') + r(0, 150, W, 60, "#4a9a5a") + r(0, 200, W, 160, "#5fbf4a") +
    r(0, 260, W, 50, "#56b043") + r(0, 200, W, 4, "#ffffff", 0, ' opacity=".5"'),
  pcs: [
    e(320, 300, 130, 22, "none", ' stroke="#fff" stroke-width="4" opacity=".7"') + person(60, 252, .95, "#ffd23f", "#2a2a3a") + r(87, 180, 16, 9, "#cfcfcf", 4) + c(105, 184, 7, "#e8e8e8") + p("M118 176 l12 -6 M120 186 l14 2", "", "#fff", 3),
    person(190, 252, 1, "#e04a4a", "#5a3a22") + p("M138 215 h-34 M138 228 h-44 M138 241 h-30", "", "#fff", 5, ' opacity=".8"'),
    person(300, 248, .95, "#3b66d6", "#2a2a3a") + c(372, 238, 12, "#fff", ' stroke="#2a2a3a" stroke-width="2"') + p("M337 228 Q357 192 372 226", "", "#fff", 3, ' stroke-dasharray="2 8"'),
    r(540, 90, 8, 120, "#fff") + r(540, 90, 96, 8, "#fff") + r(628, 90, 8, 120, "#fff") + p("M548 98 V210 M572 98 V210 M596 98 V210 M620 98 V210 M548 130 H628 M548 160 H628 M548 190 H628", "", "#fff", 1.5, ' opacity=".6"'),
    person(588, 212, .8, "#7bd34a", "#2a2a3a", {up: true}) + c(604, 150, 12, "#fff", ' stroke="#2a2a3a" stroke-width="2"') + p("M470 232 Q540 150 600 152", "", "#fff", 3, ' stroke-dasharray="2 8"'),
    person(420, 250, .75, "#e04a4a", "#5a3a22", {up: true}) + person(468, 246, .75, "#3b66d6", "#2a2a3a", {up: true}) + person(514, 250, .75, "#ffd23f", "#5a3a22", {up: true}) + star(410, 130, 10, "#ffd23f") + star(470, 100, 12, "#ff7aa8") + star(520, 140, 8, "#ffd23f") + star(300, 100, 8, "#fff")
  ]
};
SC.hill = {
  bg: r(0, 0, W, H, "#8f7fe0") + r(0, 120, W, 140, "#b59ae8", ' opacity=".7"') + c(520, 120, 54, "#ffd9a0", ' opacity=".9"') + p("M-20 262 Q150 140 330 262Z", "#6a5fc4") + r(0, 262, W, 98, "#4e9e4f") + p("M0 290H640M0 325H640", "", "#43904a", 3),
  pcs: [
    p("M-20 262 Q305 -50 660 262Z", "#78c96c") + p("M60 262 Q240 90 420 262", "", "#6ab85f", 5, ' opacity=".5"') + r(64, 214, 46, 34, "#f6e3c8") + p("M58 216 L87 192 L116 216Z", "#d0624a") + r(80, 228, 12, 20, "#8a5a2e"),
    p("M130 262 Q250 238 200 214 Q150 190 260 168 Q330 152 300 128", "", "#e0c99f", 16) + e(190, 226, 11, 7, "#9a9aaa") + e(252, 180, 9, 6, "#8a8a9a") + e(222, 206, 7, 5, "#a8a8b8") + e(310, 148, 8, 5, "#9a9aaa"),
    r(436, 150, 14, 90, "#7a4e2d") + c(443, 130, 34, "#3f9a52") + c(418, 148, 26, "#4aa95c") + c(468, 150, 26, "#4aa95c") + e(452, 122, 11, 8, "#ffd23f") + c(460, 118, 6, "#ffd23f") + p("M463 120 l8 2", "", "#f08a30", 3) + note(500, 150, .7, "#fff") + note(520, 130, .6, "#fff"),
    r(352, 222, 86, 28, "#9a6a3a", 14) + e(352, 236, 10, 14, "#b98a52") + p("M362 232 q16 -16 36 -6 q16 -4 24 -10 q-6 14 -22 18 q-20 6 -38 -2Z", "#5fbf4a") + c(398, 224, 2.4, "#222"),
    r(255, 120, 80, 8, "#e0568a", 3) + person(272, 124, .46, "#3b66d6", "#5a3a22") + person(312, 124, .46, "#23a56c", "#2a2a3a") + c(292, 118, 5, "#ffd23f") + p("M296 100 l30 -18", "", "#fff", 3, ' stroke-dasharray="1 7"') + r(330, 86, 4, 36, "#7a4e2d") + p("M334 86 l24 8 l-24 8Z", "#ffd23f"),
    p("M20 90 q60 -26 120 0 q30 12 56 -2", "", "#fff", 5, ' opacity=".85"') + p("M40 124 q50 -18 100 0", "", "#fff", 5, ' opacity=".85"') +
      r(470, 220, 22, 22, "#f6e3c8") + p("M466 222 L481 206 L496 222Z", "#e0568a") + r(504, 226, 18, 18, "#ffe08a") + p("M501 228 L513 214 L525 228Z", "#3b66d6") + r(536, 222, 24, 22, "#d6f0ff") + p("M532 224 L548 208 L564 224Z", "#d0624a") + r(572, 228, 16, 16, "#f6e3c8") + p("M569 230 L580 218 L591 230Z", "#23a56c")
  ]
};
SC.showtime = {
  bg: r(0, 0, W, H, "#2a1a5e") + r(0, 40, W, 200, "#352377") + r(0, 240, W, 120, "#8a4b2a") + r(0, 240, W, 8, "#b46a3a") + p("M0 290H640M0 330H640", "", "#7a3f22", 3) +
    r(0, 0, 110, 250, "#c43a4b") + r(530, 0, 110, 250, "#c43a4b") + p("M28 0V250M56 0V250M84 0V250M556 0V250M584 0V250M612 0V250", "", "#a22b3c", 4) + r(0, 0, W, 30, "#a22b3c") + p("M0 30 q20 20 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0", "#a22b3c"),
  pcs: [
    p("M150 34 L110 240 L190 240Z", "#ffe9a0", "", 0, ' opacity=".22"') + p("M490 34 L450 240 L530 240Z", "#ffe9a0", "", 0, ' opacity=".22"') + c(150, 34, 12, "#fff3c0") + c(490, 34, 12, "#fff3c0"),
    r(222, 44, 98, 196, "#c43a4b", 0, ' stroke="#a22b3c" stroke-width="3"') + r(320, 44, 98, 196, "#d6465a", 0, ' stroke="#a22b3c" stroke-width="3"') + g(p("M320 160 q-34 -28 -34 -52 q0 -22 24 -22 q10 0 10 12 q0 -12 10 -12 q24 0 24 22 q0 24 -34 52Z", "#ff9bb5"), ' class="glow"'),
    note(190, 150, 1.1, "#ffd23f") + note(450, 120, 1, "#7be0ff") + note(500, 170, .8, "#ffd23f") + note(150, 100, .8, "#ff9bb5"),
    r(308, 130, 4, 112, "#cfd6e8") + c(310, 128, 9, "#9aa4c0") + person(270, 246, 1.05, "#ffb703", "#8a4a2a") + g(e(278, 190, 6, 6, "#8a2a3a"), "") + note(380, 130, 1.1, "#fff") + note(420, 100, .9, "#7be0ff"),
    tr(-50, 0, p("M200 150 a82 40 0 1 1 240 0", "", "#fff", 4, ' stroke-dasharray="3 10"') + p("M440 200 a82 40 0 1 1 -240 0", "", "#7be0ff", 4, ' stroke-dasharray="3 10"')) + person(270, 246, 1.05, "#ffb703", "#8a4a2a", {up: true}),
    star(120, 120, 16, "#ffd23f") + star(520, 110, 14, "#ff9bb5") + star(200, 70, 10, "#fff") + star(440, 70, 12, "#ffd23f") + star(160, 190, 9, "#7be0ff") + star(480, 200, 10, "#ffd23f") + p("M20 250 q20 -24 40 0 M580 250 q20 -24 40 0", "", "#fff", 4)
  ]
};
SC.tacos = {
  bg: r(0, 0, W, H, "#ffb26b") + r(0, 0, W, 130, "#ffc489") + r(0, 196, W, 14, "#e0a666") + r(0, 210, W, 52, "#2a9d8f") + p("M0 226H640", "", "#238579", 3) + r(0, 262, W, 98, "#c79a62") + p("M0 300H640M0 332H640", "", "#b58650", 3),
  pcs: [
    p("M0 46 Q320 90 640 46", "", "#7a4e2d", 3) + p("M40 54 l24 0 l-12 26Z", "#ff6f91") + p("M120 62 l24 0 l-12 26Z", "#ffd23f") + p("M200 68 l24 0 l-12 26Z", "#7be0ff") + p("M280 72 l24 0 l-12 26Z", "#8be86a") + p("M360 72 l24 0 l-12 26Z", "#ff6f91") + p("M440 68 l24 0 l-12 26Z", "#ffd23f") + p("M520 62 l24 0 l-12 26Z", "#7be0ff") + p("M600 54 l24 0 l-12 26Z", "#8be86a") +
      e(110, 196, 44, 9, "#fff", ' stroke="#3b66d6" stroke-width="3"') + e(530, 196, 44, 9, "#fff", ' stroke="#3b66d6" stroke-width="3"'),
    tr(-100, 0, e(190, 176, 30, 20, "#7bd34a") + e(168, 168, 20, 16, "#5fb83a") + e(212, 168, 20, 16, "#8be86a") + e(190, 156, 18, 12, "#5fb83a") + p("M240 190 q10 -12 22 -2", "#7bd34a") + p("M262 192 q8 -10 18 -2", "#5fb83a")),
    tr(-96, 0, r(262, 140, 108, 56, "#4a4a5a", 8) + e(316, 140, 54, 10, "#3a3a48") + e(316, 140, 46, 7, "#7a3b1e") + p("M290 120 q-10 -16 0 -30 M316 118 q-10 -16 0 -30 M342 120 q-10 -16 0 -30", "", "#fff", 4, ' opacity=".7"') + r(366, 152, 28, 7, "#4a4a5a", 3)),
    tr(-112, 0, p("M400 196 L420 140 L450 140 L470 196Z", "#cfd6e8") + p("M412 150h26M410 162h30M408 174h34", "", "#9aa4c0", 2) + p("M475 196 l20 -18 l20 18Z", "#ffd23f") + p("M432 134 q-4 -10 -12 -6 M440 134 q0 -12 -10 -10 M448 134 q6 -10 -2 -14", "", "#ffc107", 3)),
    tr(24, 0, p("M490 196 A28 28 0 0 1 546 196Z", "#f2c36b") + p("M546 196 A28 28 0 0 1 602 196Z", "#e8b25a") + p("M520 196 A28 28 0 0 1 576 196Z", "#f6d58e", ' opacity=".95"') + p("M510 150 q-8 -14 2 -26 M540 150 q-8 -14 2 -26 M570 150 q-8 -14 2 -26", "", "#fff", 4, ' opacity=".7"')),
    tr(130, 14, p("M270 150 A56 56 0 0 1 382 150Z", "#f2c36b") + p("M274 146 q12 -14 22 0 t22 0 t22 0 t22 0", "", "#5fb83a", 8) + p("M286 134 l10 -6 l8 8 l10 -8 l12 6", "", "#ffd23f", 6) + c(310, 122, 5, "#e8452c") + c(334, 118, 5, "#e8452c") + c(356, 126, 5, "#e8452c") + e(326, 156, 56, 8, "#fff"))
  ]
};
SC.creek = {
  bg: r(0, 0, W, H, "#bfe9ff") + e(520, 60, 70, 18, "#fff", ' opacity=".8"') + r(0, 110, W, 100, "#4a9b6a") + p("M0 150 q40 -50 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 V210H0Z", "#3f8a5c") + r(0, 196, W, 66, "#6ec8e8") + p("M20 216h50M120 232h70M300 220h60M470 234h80", "", "#fff", 3, ' opacity=".7"') + r(0, 262, W, 98, "#9bc86a") + p("M0 300H640M0 332H640", "", "#8ab85c", 3),
  pcs: [
    p("M0 360 Q120 300 260 268", "", "#e0c99f", 46) + person(120, 292, .8, "#e04a4a", "#5a3a22") + person(60, 306, .8, "#3b66d6", "#2a2a3a") + e(150, 300, 14, 6, "#fff", ' opacity=".6"') + e(180, 296, 10, 5, "#fff", ' opacity=".5"'),
    r(402, 90, 24, 130, "#7a4e2d") + c(414, 80, 66, "#3c8d4a") + c(358, 106, 44, "#3f9a52") + c(472, 108, 46, "#3f9a52") + c(414, 56, 40, "#4aa95c") + p("M414 140 q-26 14 -40 6 M414 130 q22 10 36 2", "", "#6a4220", 6),
    p("M360 250 l12 -8 l-4 14Z", "#e8962c") + p("M300 256 l14 -6 l-2 12Z", "#f0b43c") + p("M440 246 l12 -6 l0 14Z", "#d6641c") + p("M330 238 l12 -6 l-4 14Z", "#f0b43c") + p("M520 252 l14 -6 l-2 12Z", "#e8962c") + p("M380 140 l10 -6 l-2 10Z", "#f0b43c") + p("M440 150 l10 -4 l-2 10Z", "#e8962c") + p("M350 170 l10 -4 l-2 10Z", "#d6641c"),
    e(300, 250, 44, 10, "#8a6a45") + e(300, 247, 34, 6, "#a8845a") + person(300, 200, .78, "#3b66d6", "#2a2a3a", {up: true}) + person(180, 258, .7, "#e04a4a", "#5a3a22") + p("M255 205 q10 -26 20 0", "", "#fff", 3, ' stroke-dasharray="2 7"'),
    r(548, 130, 10, 124, "#8a5a2e") + p("M558 130 l54 16 l-54 16Z", "#ffd23f") + star(584, 146, 8, "#fff") + person(500, 252, .75, "#3b66d6", "#2a2a3a", {up: true}),
    p("M420 232 q8 -34 20 0 M450 232 q6 -42 20 0 M480 232 q8 -30 18 0", "", "#fff", 4) + c(432, 196, 4, "#fff") + c(460, 190, 5, "#fff") + c(488, 198, 4, "#fff") + c(446, 178, 3, "#fff") + e(456, 238, 40, 6, "none", ' stroke="#fff" stroke-width="3" opacity=".8"') + e(456, 238, 58, 9, "none", ' stroke="#fff" stroke-width="2" opacity=".5"')
  ]
};

function sceneSvg(id, n, o){
  o = o || {};
  var s = SC[id]; if(!s) return "";
  var pcs = s.pcs.map(function(x, k){ return '<g class="pc' + (k < n ? "" : " off") + '" data-k="' + k + '">' + x + '</g>'; }).join("");
  return '<svg viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + s.bg + pcs + (o.lock ? lockArt() : "") + '</svg>';
}
function lockArt(){ return '<rect width="640" height="360" fill="#1d1858" opacity=".62"/><g transform="translate(320 180)"><rect x="-38" y="-8" width="76" height="62" rx="12" fill="#fff"/><path d="M-22 -8V-24a22 22 0 0 1 44 0V-8" fill="none" stroke="#fff" stroke-width="10"/><circle cx="0" cy="20" r="8" fill="#3b66d6"/></g>'; }

/* the home picture: Echo's meadow at dusk (a still picture; the fireflies float over the whole page) */
function homeSvg(){
  return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
    r(0, 0, W, H, "#2a2f7a") + r(0, 120, W, 140, "#4a3f94", ' opacity=".7"') + r(0, 200, W, 80, "#8a5aa0", ' opacity=".5"') +
    c(500, 80, 34, "#fff1c9") + c(514, 72, 30, "#2a2f7a", ' opacity=".0"') +
    star(90, 60, 6, "#fff") + star(210, 40, 5, "#ffe9a0") + star(330, 76, 4, "#fff") + star(420, 36, 5, "#fff") + star(580, 150, 4, "#ffe9a0") + star(40, 130, 4, "#fff") +
    p("M-20 250 Q120 160 280 250Z", "#2e5f7a") + p("M200 250 Q420 130 680 250Z", "#2a5570") + r(0, 240, W, 120, "#3c7a5a") + p("M0 290H640M0 330H640", "", "#356f52", 3) +
    r(528, 140, 12, 100, "#5a3a22") + c(534, 126, 44, "#2f7a52") + c(510, 148, 28, "#38875a") + c(560, 148, 28, "#38875a") + r(36, 196, 60, 44, "#f6d9a8") + p("M28 198 L66 168 L104 198Z", "#c4573a") + r(56, 212, 20, 28, "#8a5a2e") + r(98, 204, 10, 18, "#ffe08a", ' opacity=".0"') + '</svg>';
}

/* ---- icons ---- */
var IC = {
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.4" fill="currentColor"/></svg>',
  say: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M8 10h8M8 13h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  find: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15a9 9 0 0 0 18 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M12 3v8m-3.5-3.5L12 11l3.5-3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5Z" fill="currentColor"/></svg>',
  speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z" fill="currentColor"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bone: '<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(-38 12 12)" fill="currentColor"><rect x="4.5" y="9.4" width="15" height="5.2" rx="2.4"/><circle cx="5" cy="8.4" r="3"/><circle cx="5" cy="15.6" r="3"/><circle cx="19" cy="8.4" r="3"/><circle cx="19" cy="15.6" r="3"/></g></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.6 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6Z" fill="currentColor"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
  book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5C6 4 9 4 12 6c3-2 6-2 9-.5V19c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 6v13.5" stroke="currentColor" stroke-width="2"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  paw: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="16" rx="5.2" ry="4.4" fill="currentColor"/><ellipse cx="5" cy="10.5" rx="2.2" ry="2.8" fill="currentColor"/><ellipse cx="9.4" cy="6" rx="2.2" ry="2.8" fill="currentColor"/><ellipse cx="14.6" cy="6" rx="2.2" ry="2.8" fill="currentColor"/><ellipse cx="19" cy="10.5" rx="2.2" ry="2.8" fill="currentColor"/></svg>'
};

/* ---- Echo (the same drawing as Echo's Trick School) ---- */
function echo(mood){
  return '<svg class="echo' + (mood ? " " + mood : "") + '" viewBox="0 0 330 210" aria-hidden="true"><g class="bod">' +
    '<path class="tail" d="M66 112 C40 98 34 74 46 60" stroke="#8a5528" stroke-width="12" fill="none" stroke-linecap="round"/>' +
    '<g class="legs-back"><rect x="82" y="128" width="20" height="58" rx="9" fill="#9a6232"/><rect x="108" y="128" width="20" height="58" rx="9" fill="#a8703c"/></g>' +
    '<g class="legs-front"><rect x="178" y="128" width="20" height="58" rx="9" fill="#a8703c"/><g class="paw"><rect x="200" y="128" width="20" height="58" rx="9" fill="#9a6232"/></g></g>' +
    '<ellipse cx="148" cy="122" rx="82" ry="40" fill="#b77a41"/><ellipse cx="150" cy="134" rx="50" ry="18" fill="#e6c49a"/>' +
    '<g class="head"><ellipse cx="236" cy="86" rx="40" ry="36" fill="#b77a41"/>' +
      '<path d="M210 60 C196 70 194 102 206 112 C216 96 218 74 210 60Z" fill="#7a4720"/>' +
      '<ellipse cx="268" cy="98" rx="22" ry="16" fill="#e6c49a"/>' +
      '<g class="open"><circle cx="248" cy="78" r="6" fill="#22303c"/><circle cx="250" cy="76" r="2" fill="#fff"/></g>' +
      '<path class="shut" d="M241 80 Q248 71 255 80" stroke="#22303c" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="284" cy="92" rx="8" ry="6" fill="#22303c"/>' +
      '<path class="tongue" d="M272 108 Q275 124 283 108Z" fill="#ff7a8a"/>' +
      '<path d="M268 106 Q276 114 286 106" stroke="#22303c" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<rect x="214" y="112" width="40" height="9" rx="4" fill="#3d7be0"/>' +
      '<text class="zzz" x="270" y="40" font-size="26" font-weight="800" fill="#22303c">z z</text></g>' +
    '<circle class="ball" cx="300" cy="150" r="12" fill="#c7ea46" stroke="#8bb31d" stroke-width="3"/></g></svg>';
}

/* ---- the dusk sky: stars, a moon, far hills, and a few slow fireflies. Calm; stops with "reduce motion". ---- */
function sky(el){
  if(!el) return;
  var s = 7, rnd = function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; };
  var stars = "";
  for(var k = 0; k < 46; k++){ var x = rnd() * 1000, y = rnd() * 520, rr = .8 + rnd() * 1.8; stars += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + rr.toFixed(1) + '" fill="#fff" class="tws" style="animation-delay:-' + (rnd() * 6).toFixed(1) + 's;animation-duration:' + (3 + rnd() * 4).toFixed(1) + 's"/>'; }
  var flies = "";
  for(var j = 0; j < 16; j++){
    flies += '<i style="left:' + (rnd() * 96).toFixed(0) + '%;top:' + (30 + rnd() * 66).toFixed(0) + '%;--dx:' + ((rnd() - .5) * 90).toFixed(0) + 'px;--dy:' + ((rnd() - .5) * 70).toFixed(0) + 'px;animation-duration:' + (14 + rnd() * 12).toFixed(0) + 's,' + (3 + rnd() * 3).toFixed(1) + 's;animation-delay:-' + (rnd() * 20).toFixed(0) + 's,-' + (rnd() * 5).toFixed(1) + 's"></i>';
  }
  el.innerHTML = '<svg viewBox="0 0 1000 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1740"/><stop offset=".55" stop-color="#232a72"/><stop offset=".85" stop-color="#4a3a8c"/><stop offset="1" stop-color="#7a4a98"/></linearGradient></defs>' +
    '<rect width="1000" height="520" fill="url(#dusk)"/>' + stars +
    '<circle cx="860" cy="92" r="52" fill="#fff4cf" opacity=".10"/><circle cx="860" cy="92" r="34" fill="#fff4cf" opacity=".95"/><circle cx="848" cy="82" r="6" fill="#efe0b0" opacity=".7"/><circle cx="872" cy="100" r="8" fill="#efe0b0" opacity=".6"/>' +
    '<path d="M0 470 Q180 400 360 450 T720 440 T1000 430 V520H0Z" fill="#1a2a5e" opacity=".9"/><path d="M0 500 Q250 450 520 490 T1000 480 V520H0Z" fill="#15224f"/></svg>' +
    '<div class="flies" aria-hidden="true">' + flies + '</div>';
}

window.EchoLook = {
  scene: sceneSvg, home: homeSvg, icon: function(n){ return IC[n] || ""; }, echo: echo, sky: sky, pieces: function(id){ return SC[id] ? SC[id].pcs.length : 0; }, star: star, g: g, r: r, c: c, e: e, p: p
};
})();
