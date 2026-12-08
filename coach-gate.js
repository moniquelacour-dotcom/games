/* Coach gate: this game opens only during a session with the coach.
   Two ways in:
   1. The coach's day link (?day=<code>): opens it for 90 minutes from the
      first time that link is used, on that calendar day only. Clicking the
      same link after the 90 minutes are up opens it for another 90.
   2. The hub: while the coach's hub page is live, the student hub writes
      Date.now() to localStorage "coach-gate.live" every few seconds. The game
      stays open while that is less than 5 minutes old.
   The page re-checks every 15 seconds, so it locks soon after a session ends. */
(function(){
  var SALT = "bureau-burrow-lantern-41";
  var PASS = "coach-gate.v1", LIVE = "coach-gate.live";
  var DAY_MS = 90 * 60 * 1000, LIVE_MS = 5 * 60 * 1000;
  function today(){ var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function code(day){ var h = 2166136261; var s = SALT + "|" + day; for(var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36).slice(-5); }
  function read(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function open(){
    var now = Date.now(), live = +read(LIVE) || 0;
    if(live && now - live < LIVE_MS && live <= now + 60000) return true;
    try{ var p = JSON.parse(read(PASS) || "null"); if(p && p.day === today() && now < p.until) return true; }catch(e){}
    return false;
  }
  try{
    var q = new URLSearchParams(location.search), given = (q.get("day") || "").trim().toLowerCase();
    if(given){
      var t = today();
      if(given === code(t)){
        var old = null; try{ old = JSON.parse(read(PASS) || "null"); }catch(e){}
        if(!old || old.day !== t || Date.now() >= old.until){ try{ localStorage.setItem(PASS, JSON.stringify({day:t, until:Date.now() + DAY_MS})); }catch(e){} }
      }
      q.delete("day");
      var s = q.toString();
      try{ history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash); }catch(e){}
    }
  }catch(e){}
  var CSS = 'body>*:not(#coachGate){display:none!important}#coachGate{display:flex;min-height:100vh;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;background:#faf6ee;font:20px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#2b2118;text-align:center}#coachGate div{max-width:440px;background:#fff;border:2px solid #e6dcc8;border-radius:18px;padding:28px 24px}#coachGate .big{font-size:56px;line-height:1}';
  var locked = false;
  function lock(){
    if(locked) return; locked = true;
    var st = document.createElement("style"); st.id = "coachGateCss"; st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
    function card(){ if(document.getElementById("coachGate")) return; var g = document.createElement("section"); g.id = "coachGate"; g.innerHTML = '<div><p class="big">🐇🔒</p><p><b>This game opens during your session with your coach.</b></p><p>Ask your coach for today\'s link.</p></div>'; document.body.appendChild(g); }
    if(document.body) card(); else document.addEventListener("DOMContentLoaded", card);
  }
  if(!open()) lock();
  setInterval(function(){
    if(!locked && !open()) lock();
    else if(locked && open()) location.reload();
  }, 15000);
})();
