/* Portfolio : animations, pipeline interactif, projets avec architecture animée, frise du parcours.
   Les animations sont illustratives et ne contiennent aucune donnée client. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var L = function () { return root.lang === "en" ? "en" : "fr"; };
  var bi = function (fr, en) { return '<span data-fr>' + fr + '</span><span data-en>' + en + '</span>'; };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Outils : [nom, slug Simple Icons] ---------- */
  var T = {
    python:["Python","python"], django:["Django","django"], react:["React","react"], llm:["LLM",""], rag:["RAG",""],
    langchain:["LangChain","langchain"], ollama:["Ollama","ollama"], docker:["Docker","docker"], k8s:["Kubernetes","kubernetes"],
    terraform:["Terraform","terraform"], azure:["Azure",""], gha:["GitHub Actions","githubactions"], argocd:["Argo CD","argo"],
    elastic:["Elasticsearch","elasticsearch"], nginx:["Nginx","nginx"], laravel:["Laravel","laravel"], php:["PHP","php"],
    mysql:["MySQL","mysql"], modsec:["ModSecurity",""], tls:["TLS","letsencrypt"], gitlab:["GitLab CI","gitlab"],
    sonar:["SonarQube","sonarqubeserver"], aws:["AWS",""], drf:["Django REST","django"], flutter:["Flutter","flutter"],
    postgres:["PostgreSQL","postgresql"], java:["Java","openjdk"], postfix:["Postfix",""], dovecot:["Dovecot",""],
    spf:["SPF/DKIM",""], linux:["Linux","linux"], solidity:["Solidity","solidity"], ethereum:["Ethereum","ethereum"],
    hardhat:["Hardhat",""], web3:["Web3.js","web3dotjs"], gcp:["GCP","googlecloud"], ansible:["Ansible","ansible"],
    jmeter:["JMeter","apachejmeter"], prometheus:["Prometheus","prometheus"], grafana:["Grafana","grafana"],
    spring:["Spring Boot","springboot"], powerbi:["Power BI",""], bootstrap:["Bootstrap","bootstrap"],
    rest:["API REST","openapiinitiative"], js:["JavaScript","javascript"], html:["HTML5","html5"], css:["CSS","css"],
    jenkins:["Jenkins","jenkins"], zap:["OWASP ZAP","owasp"], depcheck:["Dependency-Check","owasp"], vault:["Vault","vault"],
    esxi:["VMware ESXi","vmware"], proxmox:["Proxmox","proxmox"], git:["Git","git"], helm:["Helm","helm"],
    trivy:["Trivy","trivy"], gitleaks:["Gitleaks",""], semgrep:["Semgrep","semgrep"], snyk:["Snyk","snyk"],
    windows:["Windows Server",""], fortinet:["Fortinet","fortinet"], cisco:["Cisco","cisco"], wazuh:["Wazuh","wazuh"],
    junit:["JUnit","junit5"], selenium:["Selenium","selenium"], harbor:["Harbor","harbor"], checkov:["Checkov",""],
    nexus:["Nexus","sonatype"], jfrog:["Artifactory","jfrog"], pytorch:["Machine Learning","pytorch"]
  };
  function iconURL(k) { var s = (T[k] || [])[1]; return s ? "https://cdn.simpleicons.org/" + s + "/_/e8ecf3" : ""; }
  function initials(k) { return (T[k] ? T[k][0] : k).replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase(); }
  function iconEl(k, size) {
    var u = iconURL(k);
    if (!u) return fb(k, size);
    var img = new Image(size || 20, size || 20);
    img.alt = T[k] ? T[k][0] : k; img.loading = "lazy"; img.src = u;
    img.onerror = function () { if (img.parentNode) img.parentNode.replaceChild(fb(k, size), img); };
    return img;
  }
  function fb(k, size) {
    var b = document.createElement("b"); b.className = "tf"; b.textContent = initials(k);
    if (size) { b.style.width = b.style.height = size + "px"; b.style.fontSize = Math.round(size * 0.42) + "px"; }
    return b;
  }

  /* ---------- Langue ---------- */
  var langBtns = $$(".lang button");
  function setLang(l) {
    root.lang = l;
    langBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.set === l); });
    try { localStorage.setItem("lang", l); } catch (e) {}
    pipeRender();
    if (tagEl) setTag(roleIdx, true);
    if (typeof renderTL === 'function' && vt) { renderTL(); fillTL(); }
  }
  langBtns.forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.set); }); });

  /* ---------- Nav ---------- */
  var nav = $("#nav");
  window.addEventListener("scroll", function () { nav.classList.toggle("solid", window.scrollY > 30); }, { passive: true });

  /* ---------- Rôles tapés + sous-titre associé ---------- */
  var ROLES = {
    fr: ["Consultant DevSecOps & Cloud", "Développeur Full Stack & IA", "Formateur & chef de projet IT"],
    en: ["DevSecOps & Cloud Consultant", "Full Stack & AI Developer", "Trainer & IT Project Manager"]
  };
  var TAGS = {
    fr: ["Des pipelines CI/CD où la sécurité est automatique, et des déploiements Cloud reproductibles, du commit à la production.",
         "Des applications web et mobiles complètes, enrichies d'IA générative : LLM et RAG hébergés en local, vos données restent chez vous.",
         "Je forme vos équipes et je pilote vos projets IT, du cadrage à la mise en production."],
    en: ["CI/CD pipelines where security is automatic, and repeatable cloud deployments, from commit to production.",
         "Complete web and mobile apps powered by generative AI: self-hosted LLM and RAG, your data stays with you.",
         "I train your teams and lead your IT projects, from scoping to go-live."]
  };
  var roleIdx = 0, tagEl = $("#tagline");
  function setTag(i, instant) {
    var txt = TAGS[L()][i % 3];
    if (instant || reduce) { tagEl.textContent = txt; return; }
    tagEl.classList.add("fade");
    setTimeout(function () { tagEl.textContent = txt; tagEl.classList.remove("fade"); }, 350);
  }
  (function type() {
    var el = $("#typed"), ci = 0, del = false;
    setTag(0, true);
    function tick() {
      var w = ROLES[L()][roleIdx % 3];
      if (reduce) { el.textContent = w; setTag(roleIdx, true); roleIdx++; return setTimeout(tick, 4000); }
      ci += del ? -1 : 1;
      el.textContent = w.slice(0, ci);
      var t = del ? 28 : 55;
      if (!del && ci >= w.length) { del = true; t = 2600; }
      else if (del && ci <= 0) { del = false; roleIdx++; setTag(roleIdx); t = 300; }
      setTimeout(tick, t);
    }
    tick();
  })();

  /* ---------- Orbite d'outils ---------- */
  (function orbit() {
    var rings = [["k8s", "terraform", "docker", "ansible", "jenkins", "vault"],
                 ["python", "react", "spring", "langchain", "gitlab", "prometheus", "grafana", "sonar", "gha", "argocd"]];
    [$(".ring.r1"), $(".ring.r2")].forEach(function (ring, i) {
      var list = rings[i];
      list.forEach(function (k, j) {
        var a = (360 / list.length) * j;
        var o = document.createElement("div"); o.className = "o";
        o.style.transform = "rotate(" + a + "deg) translate(" + (i ? 50 : 50) + "cqw) rotate(" + (-a) + "deg)";
        var s = document.createElement("span"); s.title = T[k][0]; s.appendChild(iconEl(k, 24));
        o.appendChild(s); ring.appendChild(o);
      });
    });
    // position en pixels (cqw peu supporté sur un élément tourné) : recalcul
    function place() {
      [$(".ring.r1"), $(".ring.r2")].forEach(function (ring) {
        var r = ring.offsetWidth / 2, os = $$(".o", ring), n = os.length;
        os.forEach(function (o, j) { var a = 360 / n * j; o.style.transform = "rotate(" + a + "deg) translate(" + r + "px) rotate(" + (-a) + "deg)"; });
      });
    }
    place(); window.addEventListener("resize", place);
  })();

  /* ---------- Apparition + compteurs ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(function (el) { io.observe(el); });
  $$("[data-count]").forEach(function (el) {
    var end = +el.dataset.count, suf = el.dataset.suffix || "", start = end > 1000 ? 1990 : 0, t0 = null, dur = 1400;
    function f(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / dur), v = Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3))); el.textContent = v + suf; if (p < 1) requestAnimationFrame(f); }
    if (reduce) el.textContent = end + suf; else setTimeout(function () { requestAnimationFrame(f); }, 400);
  });

  /* ---------- Pipeline interactif ---------- */
  var PIPE = [["git","Commit"],["jenkins","Build"],["sonar","SAST"],["depcheck","SCA"],["docker","Image"],["zap","DAST"],["vault","Secrets"],["ansible","Deploy"],["esxi","Prod"]];
  var pipe = $("#pipe"), pn = $("#pnodes"), blocked = false;
  PIPE.forEach(function (p, i) {
    var d = document.createElement("div");
    d.className = "pn" + (i === 3 ? " gate" : "") + (i > 3 ? " after" : "");
    var ic = document.createElement("div"); ic.className = "ic"; ic.title = T[p[0]][0]; ic.appendChild(iconEl(p[0], 30));
    var s = document.createElement("small"); s.textContent = p[1];
    d.appendChild(ic); d.appendChild(s); pn.appendChild(d);
  });
  function pipeRender() {
    var fr = L() === "fr";
    $("#pstatus").textContent = blocked
      ? (fr ? "✖ CVE critique (CVSS ≥ 9, CISA KEV) · build bloqué avant la production" : "✖ Critical CVE (CVSS ≥ 9, CISA KEV) · build blocked before production")
      : (fr ? "✔ 0 vulnérabilité critique · livraison continue" : "✔ 0 critical vulnerabilities · continuous delivery");
    $("#ptoggle").textContent = blocked ? (fr ? "Corriger la dépendance" : "Fix the dependency") : (fr ? "💉 Injecter une CVE" : "💉 Inject a CVE");
  }
  $("#ptoggle").addEventListener("click", function () { blocked = !blocked; pipe.classList.toggle("blocked", blocked); pipeRender(); });

  /* ---------- Projets ---------- */
  // d: domaines (ia, cloud, secu, web, chain) · f: étapes [outil, libellé FR, libellé EN]
  var P = [
    { y:"2026", e:"🎓", d:["ia","cloud"], fr:"Éducation · IA", en:"Education · AI",
      sfr:"Apprentissage personnalisé par IA", sen:"AI-personalised learning",
      t:["python","django","react","llm","rag","langchain","ollama","docker","k8s","terraform","azure","gha","argocd"],
      f:[["gha","CI","CI"],["docker","Image","Image"],["terraform","IaC Azure","Azure IaC"],["argocd","GitOps","GitOps"],["k8s","Kubernetes","Kubernetes"],["django","API","API"],["langchain","RAG + LLM","RAG + LLM"],["react","Parcours","Learning path"]] },
    { y:"2024", e:"🏛️", d:["ia"], fr:"Assistant RAG local", en:"Self-hosted RAG assistant",
      sfr:"Aucune donnée ne sort du client", sen:"No data leaves the client",
      t:["python","langchain","ollama","elastic","docker","nginx"],
      f:[["python","Ingestion","Ingestion"],["elastic","Vecteurs","Vectors"],["nginx","Question","Question"],["langchain","Recherche","Retrieval"],["ollama","LLM local","Local LLM"],["docker","Réponse","Answer"]] },
    { y:"2023", e:"📑", d:["secu","cloud","web"], fr:"Expertise comptable", en:"Accounting firm",
      sfr:"Partage de documents sécurisé", sen:"Secure document sharing",
      t:["laravel","mysql","docker","nginx","modsec","tls","gitlab","sonar","aws"],
      f:[["gitlab","CI","CI"],["sonar","SAST","SAST"],["docker","Image","Image"],["aws","AWS","AWS"],["tls","TLS","TLS"],["modsec","WAF","WAF"],["laravel","App","App"],["mysql","Données","Data"]] },
    { y:"2022", e:"🌾", d:["web"], fr:"Agriculture", en:"Agriculture",
      sfr:"Gestion d'exploitation, web + mobile", sen:"Farm management, web + mobile",
      t:["drf","flutter","postgres","docker"],
      f:[["flutter","Mobile","Mobile"],["drf","API","API"],["postgres","Base","Database"],["docker","Déploiement","Deploy"]] },
    { y:"2021", e:"✉️", d:["secu"], fr:"Messagerie sécurisée", en:"Secure email",
      sfr:"Serveur mail + app Java", sen:"Mail server + Java app",
      t:["java","postfix","dovecot","tls","spf","linux"],
      f:[["java","Envoi","Send"],["tls","TLS","TLS"],["postfix","SMTP","SMTP"],["spf","SPF/DKIM","SPF/DKIM"],["dovecot","IMAP","IMAP"],["linux","Serveur","Server"]] },
    { y:"2021", e:"🗳️", d:["chain","web"], fr:"Vote électronique", en:"E-voting",
      sfr:"Smart contract, votes infalsifiables", sen:"Smart contract, tamper-proof votes",
      t:["solidity","ethereum","hardhat","web3","react"],
      f:[["react","Bulletin","Ballot"],["web3","Signature","Signature"],["solidity","Contrat","Contract"],["ethereum","Bloc","Block"],["hardhat","Résultat","Result"]] },
    { y:"2020–21", e:"🛒", d:["cloud"], fr:"E-commerce", en:"E-commerce",
      sfr:"Déploiement + tests de charge", sen:"Deployment + load testing",
      t:["gcp","docker","ansible","nginx","mysql","tls","jmeter","prometheus","grafana"],
      f:[["ansible","Config","Config"],["gcp","GCP","GCP"],["docker","Boutique","Store"],["nginx","Cache + TLS","Cache + TLS"],["mysql","Base","Database"],["jmeter","Charge","Load"],["prometheus","Métriques","Metrics"],["grafana","Tableaux","Dashboards"]] },
    { y:"2019", e:"📦", d:["web"], fr:"Achats", en:"Procurement",
      sfr:"Achats + tableau de bord", sen:"Purchasing + dashboard",
      t:["spring","react","mysql","powerbi"],
      f:[["react","Demande","Request"],["spring","Validation","Approval"],["mysql","Commande","Order"],["powerbi","Tableau de bord","Dashboard"]] },
    { y:"2019", e:"💎", d:["web"], fr:"Bijouterie", en:"Jewellery shop",
      sfr:"Stocks, ventes, clients", sen:"Stock, sales, customers",
      t:["python","django","postgres","bootstrap"],
      f:[["bootstrap","Caisse","Checkout"],["django","Stock","Stock"],["postgres","Ventes","Sales"]] },
    { y:"2018", e:"💊", d:["web"], fr:"Parapharmacie", en:"Parapharmacy",
      sfr:"Flux métier", sen:"Business flows",
      t:["laravel","mysql","bootstrap","rest"],
      f:[["bootstrap","Interface","UI"],["rest","API REST","REST API"],["laravel","Métier","Logic"],["mysql","Données","Data"]] },
    { y:"2017", e:"📝", d:["web"], fr:"Quiz en ligne", en:"Online quiz",
      sfr:"Épreuves aléatoires, correction auto", sen:"Random tests, auto-grading",
      t:["spring","mysql","js","bootstrap"],
      f:[["mysql","Questions","Questions"],["spring","Tirage","Draw"],["js","Réponses","Answers"],["spring","Correction","Grading"]] },
    { y:"2016", e:"🖥️", d:["web"], fr:"Simulateur e-learning", en:"E-learning simulator",
      sfr:"Formation interactive", sen:"Interactive training",
      t:["html","css","js","php","mysql"],
      f:[["html","Scénario","Scenario"],["js","Interaction","Interaction"],["php","Progression","Progress"],["mysql","Suivi","Tracking"]] }
  ];
  var DOM = [["all","Tout","All"],["ia","IA","AI"],["cloud","Cloud & DevOps","Cloud & DevOps"],["secu","Sécurité","Security"],["web","Web & mobile","Web & mobile"],["chain","Blockchain","Blockchain"]];
  var grid = $("#grid"), filters = $("#filters");
  DOM.forEach(function (d, i) {
    var b = document.createElement("button"); b.type = "button"; b.className = "chip" + (i ? "" : " on");
    var n = d[0] === "all" ? P.length : P.filter(function (p) { return p.d.indexOf(d[0]) >= 0; }).length;
    b.innerHTML = bi(d[1], d[2]) + " · " + n;
    b.addEventListener("click", function () {
      $$(".chip", filters).forEach(function (c) { c.classList.remove("on"); }); b.classList.add("on");
      $$(".tile", grid).forEach(function (t, j) { t.classList.toggle("hide", d[0] !== "all" && P[j].d.indexOf(d[0]) < 0); });
    });
    filters.appendChild(b);
  });
  P.forEach(function (p, i) {
    var t = document.createElement("button"); t.type = "button"; t.className = "tile reveal";
    t.innerHTML = '<span class="emo">' + p.e + '</span><span class="yr">' + p.y + '</span><h3>' + bi(p.fr, p.en) + '</h3><p>' + bi(p.sfr, p.sen) + '</p><div class="tools"></div><span class="go">→</span>';
    var tools = $(".tools", t);
    p.t.slice(0, 5).forEach(function (k) { tools.appendChild(iconEl(k, 20)); });
    if (p.t.length > 5) { var m = document.createElement("span"); m.className = "more"; m.textContent = "+" + (p.t.length - 5); tools.appendChild(m); }
    t.addEventListener("mousemove", function (e) { var r = t.getBoundingClientRect(); t.style.setProperty("--mx", (e.clientX - r.left) + "px"); t.style.setProperty("--my", (e.clientY - r.top) + "px"); });
    t.addEventListener("click", function () { openModal(p); });
    grid.appendChild(t); io.observe(t);
  });

  /* ---------- Fenêtre projet : architecture animée ---------- */
  var modal = $("#modal"), raf = null;
  $("#mclose").addEventListener("click", function () { modal.close(); });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", function () { cancelAnimationFrame(raf); });
  var NS = "http://www.w3.org/2000/svg";
  function sv(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }

  function openModal(p) {
    var en = L() === "en";
    $("#memo").textContent = p.e;
    $("#mtitle").textContent = en ? p.en : p.fr;
    $("#mdesc").textContent = p.y + " · " + (en ? p.sen : p.sfr);
    var st = $("#mstack"); st.innerHTML = "";
    p.t.forEach(function (k) { var s = document.createElement("span"); s.appendChild(iconEl(k, 16)); s.appendChild(document.createTextNode(T[k][0])); st.appendChild(s); });
    var note = document.createElement("span"); note.style.cssText = "border:0;background:none;color:var(--muted);font-size:12px";
    note.textContent = en ? "Illustrative animation · no client data" : "Animation illustrative · sans données client"; st.appendChild(note);

    // disposition en serpentin, 4 colonnes
    var n = p.f.length, C = Math.min(4, n), W = 130, H = 84, GX = 46, GY = 56;
    var rows = Math.ceil(n / C), vw = C * W + (C - 1) * GX, vh = rows * H + (rows - 1) * GY + 20;
    var svg = sv("svg", { viewBox: "-10 -10 " + (vw + 20) + " " + (vh + 10), role: "img", "aria-label": en ? "Architecture" : "Architecture" });
    var pts = p.f.map(function (s, i) {
      var r = Math.floor(i / C), c = i % C; if (r % 2) c = C - 1 - c;
      return [c * (W + GX) + W / 2, r * (H + GY) + H / 2];
    });
    var d = "M" + pts.map(function (q) { return q[0] + " " + q[1]; }).join(" L");
    sv("path", { d: d, "class": "edge" }, svg);
    var nodes = p.f.map(function (s, i) {
      var g = sv("g", { "class": "dn", transform: "translate(" + (pts[i][0] - W / 2) + "," + (pts[i][1] - H / 2) + ")" }, svg);
      sv("rect", { width: W, height: H, rx: 16 }, g);
      var u = iconURL(s[0]);
      if (u) {
        var im = sv("image", { href: u, x: W / 2 - 15, y: 14, width: 30, height: 30 }, g);
        im.addEventListener("error", function () { im.remove(); var tx = sv("text", { x: W / 2, y: 36 }, g); tx.textContent = initials(s[0]); });
      } else { var tx = sv("text", { x: W / 2, y: 36, style: "font-size:16px;fill:#e8ecf3" }, g); tx.textContent = initials(s[0]); }
      var lb = sv("text", { x: W / 2, y: 66 }, g); lb.textContent = en ? s[2] : s[1];
      return g;
    });
    var pk = sv("circle", { r: 7, fill: "#3ddc97", style: "filter:drop-shadow(0 0 8px #3ddc97)" }, svg);
    var diag = $("#mdiag"); diag.innerHTML = ""; diag.appendChild(svg);

    // déplacement du paquet le long du chemin, pause sur chaque nœud
    var seg = [0];
    for (var i = 1; i < n; i++) seg.push(seg[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    var cap = $("#mcap"), speed = 0.22, pause = 520, total = seg[n - 1];
    var cur = -1, pos = 0, last = null, hold = 0;
    function at(dist) {
      var j = 0; while (j < n - 2 && dist > seg[j + 1]) j++;
      var k = seg[j + 1] - seg[j] || 1, t = Math.min(1, (dist - seg[j]) / k);
      return [pts[j][0] + (pts[j + 1] ? (pts[j + 1][0] - pts[j][0]) * t : 0), pts[j][1] + (pts[j + 1] ? (pts[j + 1][1] - pts[j][1]) * t : 0)];
    }
    function light(i) {
      nodes.forEach(function (g, j) { g.setAttribute("class", "dn" + (j <= i ? " on" : "")); });
      var s = p.f[i]; cap.textContent = "▸ " + (i + 1) + "/" + n + " · " + T[s[0]][0] + " — " + (L() === "en" ? s[2] : s[1]);
    }
    function frame(ts) {
      if (last === null) last = ts;
      var dt = ts - last; last = ts;
      if (hold > 0) { hold -= dt; }
      else {
        pos += dt * speed;
        var next = cur + 1;
        if (next < n && pos >= seg[next]) { pos = seg[next]; cur = next; light(cur); hold = pause; }
        if (cur >= n - 1 && hold <= 0) { pos = 0; cur = -1; hold = 900; nodes.forEach(function (g) { g.setAttribute("class", "dn"); }); }
      }
      var q = n > 1 ? at(Math.min(pos, total)) : pts[0];
      pk.setAttribute("cx", q[0]); pk.setAttribute("cy", q[1]);
      raf = requestAnimationFrame(frame);
    }
    cancelAnimationFrame(raf);
    if (reduce) { nodes.forEach(function (g) { g.setAttribute("class", "dn on"); }); cap.textContent = ""; pk.remove(); }
    else { light(0); cur = 0; hold = pause; raf = requestAnimationFrame(frame); }
    modal.showModal();
  }

  /* ---------- Parcours : timeline verticale ---------- */
  // t : pub (secteur public), free (freelance), edu (formation), cert (certification), teach (enseignement)
  // a / b : [année, mois] ; b null = en cours ; m:false = afficher l'année seule
  var TYPES = { pub:["💼","Secteur public","Public sector"], free:["🚀","Freelance","Freelance"], edu:["🎓","Formation","Education"], cert:["🏅","Certification","Certification"], teach:["🧑‍🏫","Enseignement & recherche","Teaching & research"] };
  var STEPS = [
    { t:"teach", a:[2025,11], b:null, fr:"Enseignant vacataire", en:"Visiting lecturer", ofr:"ENSA Kénitra · Master Big Data & BI", oen:"ENSA Kénitra · MSc Big Data & BI",
      s:[["4 modules : SI, systèmes d'exploitation, Cloud & virtualisation, web & mobile","4 modules: IS, operating systems, cloud & virtualisation, web & mobile"],["Promotions de 25 étudiants, 2 années universitaires","Cohorts of 25 students over 2 academic years"]] },
    { t:"teach", a:[2024,11], b:null, fr:"Doctorant en DevSecOps", en:"PhD candidate in DevSecOps", ofr:"Université Ibn Tofail · ENSA Kénitra", oen:"Ibn Tofail University · ENSA Kénitra",
      s:[["SAST, DAST et SCA dans la CI/CD sans dégrader les temps de réponse","SAST, DAST and SCA in CI/CD without slowing response times"],["Priorisation des vulnérabilités par apprentissage automatique","Machine-learning vulnerability prioritisation"],["3 articles publiés, 2 en évaluation","3 papers published, 2 under review"]] },
    { t:"edu", a:[2024,11], b:[2026,11], fr:"Master en cybersécurité", en:"MSc in Cybersecurity", ofr:"INPT, Rabat", oen:"INPT, Rabat", s:[] },
    { t:"pub", a:[2024,6], b:null, fr:"Consultant DevSecOps & Cloud", en:"DevSecOps & Cloud Consultant", ofr:"Secteur public", oen:"Public sector",
      s:[["Démarche DevSecOps et critères de mise en production","DevSecOps approach and go-live criteria"],["CI/CD Jenkins : SAST, DAST, SCA et blocage automatique","Jenkins CI/CD: SAST, DAST, SCA and automatic blocking"],["Chef de projet d'une équipe d'ingénieurs et de techniciens","Project lead for a team of engineers and technicians"]] },
    { t:"edu", a:[2021,11], b:[2023,11], fr:"Master Génie logiciel pour le Cloud", en:"MSc Software Engineering for the Cloud", ofr:"Université Ibn Tofail, Kénitra", oen:"Ibn Tofail University, Kénitra", s:[] },
    { t:"cert", a:[2021,8], b:[2021,8], fr:"Instructeur Cisco Networking Academy", en:"Cisco Networking Academy Instructor", ofr:"Cisco", oen:"Cisco", s:[] },
    { t:"cert", a:[2020,12], b:[2021,1], fr:"Cours CCNA 1, 2 et 3", en:"CCNA 1, 2 and 3 courses", ofr:"Cisco Networking Academy", oen:"Cisco Networking Academy", s:[] },
    { t:"pub", a:[2018,9], b:[2024,6], fr:"Analyste informatique & réseaux", en:"IT & Network Analyst", ofr:"Secteur public", oen:"Public sector",
      s:[["Applications web n-tiers intégrant un SIG","N-tier web applications with GIS"],["Projets d'IA : classification, prédiction, RAG","AI projects: classification, prediction, RAG"],["Réseau sécurisé et supervision (Prometheus, Grafana)","Secured network and monitoring (Prometheus, Grafana)"]] },
    { t:"free", a:[2016,1], b:null, m:false, fr:"Consultant, formateur & développeur freelance", en:"Freelance consultant, trainer & developer", ofr:"Indépendant · en parallèle", oen:"Self-employed · alongside", missions:true,
      s:[["12 missions datées et 4 formations de 3 à 10 jours","12 dated projects and 4 training courses of 3 to 10 days"]] },
    { t:"pub", a:[2015,9], b:[2018,8], fr:"Formateur en informatique", en:"IT Trainer", ofr:"Établissement public de formation", oen:"Public training institution",
      s:[["Développement, SI, bases de données avancées, réseaux","Development, IS, advanced databases, networking"],["Supports, TP et évaluations de 8 modules","Materials, labs and assessments for 8 modules"],["Salles de TP réseau (Cisco, Packet Tracer, GNS3)","Networking labs (Cisco, Packet Tracer, GNS3)"]] },
    { t:"edu", a:[2010,9], b:[2013,6], fr:"Licence fondamentale en Sciences et Techniques", en:"BSc in Science and Technology", ofr:"Université Moulay Ismail", oen:"Moulay Ismail University", s:[] }
  ];
  var MOIS = { fr:["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."], en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"] };
  var NOWD = [2026, 12];
  function fmt(d, s, l) { return s.m === false ? String(d[0]) : MOIS[l][d[1] - 1] + " " + d[0]; }
  function when(s, l) {
    var a = fmt(s.a, s, l);
    if (s.b && s.b[0] === s.a[0] && s.b[1] === s.a[1]) return a;
    return a + " – " + (s.b ? fmt(s.b, s, l) : (l === "fr" ? "aujourd'hui" : "present"));
  }
  function dur(s, l) {
    var b = s.b || NOWD, mths = (b[0] - s.a[0]) * 12 + (b[1] - s.a[1]) + 1;
    if (s.m === false) mths = (b[0] - s.a[0]) * 12;
    if (mths < 2) return "";
    var y = Math.floor(mths / 12), m = mths % 12, fr = l === "fr", out = [];
    if (y) out.push(y + (fr ? (y > 1 ? " ans" : " an") : (y > 1 ? " yrs" : " yr")));
    if (m && s.m !== false) out.push(m + (fr ? " mois" : " mo"));
    return out.join(" ");
  }
  var vt = $("#vt"), vf = $("#vtfilters");
  function renderTL() {
    var l = L(); vt.innerHTML = "";
    var line = document.createElement("div"); line.className = "vline"; line.innerHTML = "<i id='vfill'></i>"; vt.appendChild(line);
    var nowEl = document.createElement("div"); nowEl.className = "vnow";
    nowEl.innerHTML = "<span class='pulse'></span><b>" + (l === "fr" ? "Aujourd'hui" : "Today") + "</b><em>" + (l === "fr" ? "Disponible en freelance, full remote" : "Available for fully remote freelance work") + "</em>";
    vt.appendChild(nowEl);
    STEPS.forEach(function (s, i) {
      var ty = TYPES[s.t], c = document.createElement("article");
      c.className = "vitem reveal k-" + s.t; c.dataset.t = s.t;
      var ongoing = !s.b ? "<span class='live'>" + (l === "fr" ? "en cours" : "ongoing") + "</span>" : "";
      var d = dur(s, l);
      var html = "<span class='vdot'>" + ty[0] + "</span><span class='vdate'><b>" + s.a[0] + "</b></span><div class='vcard'>" +
        "<div class='vtop'><span class='vtype'>" + ty[l === "fr" ? 1 : 2] + "</span>" + ongoing + "</div>" +
        "<h3>" + (l === "fr" ? s.fr : s.en) + "</h3><p class='vorg'>" + (l === "fr" ? s.ofr : s.oen) + "</p>" +
        "<p class='vwhen'>" + when(s, l) + (d ? " <span>· " + d + "</span>" : "") + "</p>";
      if (s.s.length) html += "<button type='button' class='vmore' aria-expanded='false'>" + (l === "fr" ? "Détails" : "Details") + " <b>+</b></button><ul class='vlist'>" +
        s.s.map(function (b) { return "<li>" + b[l === "fr" ? 0 : 1] + "</li>"; }).join("") + "</ul>";
      if (s.missions) html += "<div class='vmis'></div>";
      html += "</div>";
      c.innerHTML = html;
      var btn = $(".vmore", c);
      if (btn) btn.addEventListener("click", function () { var o = c.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
      if (s.missions) {
        var vm = $(".vmis", c);
        P.slice().reverse().forEach(function (p) {
          var b = document.createElement("button"); b.type = "button"; b.className = "mchip";
          b.innerHTML = "<span>" + p.e + "</span>" + p.y; b.title = l === "fr" ? p.fr : p.en;
          b.addEventListener("click", function () { openModal(p); });
          vm.appendChild(b);
        });
      }
      vt.appendChild(c); io.observe(c);
    });
    applyTLFilter();
  }
  var tlFilter = "all";
  var VF = [["all","Tout","All"],["xp","Expérience","Experience"],["edu","Formation","Education"],["teach","Enseignement & recherche","Teaching & research"]];
  VF.forEach(function (f, i) {
    var b = document.createElement("button"); b.type = "button"; b.className = "chip" + (i ? "" : " on");
    b.innerHTML = bi(f[1], f[2]);
    b.addEventListener("click", function () { $$(".chip", vf).forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); tlFilter = f[0]; applyTLFilter(); });
    vf.appendChild(b);
  });
  function applyTLFilter() {
    var keep = { all:null, xp:["pub","free"], edu:["edu","cert"], teach:["teach"] }[tlFilter];
    $$(".vitem", vt).forEach(function (c) { c.classList.toggle("hide", !!keep && keep.indexOf(c.dataset.t) < 0); });
    // alternance gauche/droite recalculée sur les éléments visibles
    
  }
  function fillTL() {
    var r = vt.getBoundingClientRect(), vh = window.innerHeight;
    var p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
    var f = $("#vfill"); if (f) f.style.height = (p * 100) + "%";
  }
  window.addEventListener("scroll", fillTL, { passive: true });

  /* ---------- Stack ---------- */
  var CATS = [
    ["DevSecOps & sécurité","DevSecOps & security",["sonar","zap","trivy","semgrep","snyk","gitleaks","vault","modsec","wazuh"]],
    ["CI/CD & GitOps","CI/CD & GitOps",["jenkins","gitlab","gha","git","argocd","nexus","jfrog"]],
    ["Cloud & conteneurs","Cloud & containers",["azure","aws","gcp","docker","k8s","helm","harbor","esxi","proxmox"]],
    ["Infrastructure as Code","Infrastructure as Code",["terraform","ansible","checkov"]],
    ["Full Stack","Full Stack",["python","django","java","spring","php","laravel","react","js","flutter","solidity"]],
    ["IA & données","AI & data",["llm","rag","langchain","ollama","elastic","pytorch","mysql","postgres","powerbi"]],
    ["Systèmes & supervision","Systems & monitoring",["linux","windows","postfix","cisco","fortinet","prometheus","grafana"]],
    ["Tests","Testing",["junit","selenium","jmeter"]]
  ];
  var sg = $("#stackgrid");
  CATS.forEach(function (c) {
    var d = document.createElement("div"); d.className = "cat reveal";
    d.innerHTML = "<h4>" + bi(c[0], c[1]) + "</h4><div class='icons'></div>";
    var ic = $(".icons", d);
    c[2].forEach(function (k) { var t = document.createElement("span"); t.className = "ti"; t.dataset.n = T[k][0]; t.appendChild(iconEl(k, 22)); ic.appendChild(t); });
    sg.appendChild(d); io.observe(d);
  });

  /* ---------- Démarrage ---------- */
  var saved = null; try { saved = localStorage.getItem("lang"); } catch (e) {}
  setLang(saved || ((navigator.language || "fr").slice(0, 2) === "fr" ? "fr" : "en"));
})();
