/* The stage of each demo: the elements its scene in engine.js animates (found by data-k). */

export const STAGES = {
  mail: () => (
    <>
      <div className="inbox">
      <div className="pane-h">Boîte de réception</div>
      <ul className="mails" data-k="mails"></ul>
      </div>
      <div className="board">
      <div className="pane-h">Tableau de bord</div>
      <div className="kpi-row">
      <div className="kpi"><b data-k="c1">0</b><span>Réclamations</span></div>
      <div className="kpi"><b data-k="c2">0</b><span>Questions</span></div>
      <div className="kpi"><b data-k="c3">0</b><span>Ventes</span></div>
      </div>
      <p className="claims-h">Réclamations à traiter</p>
      <ol className="claims" data-k="claims"></ol>
      </div>
    </>
  ),
  odoo: () => (
    <>
      <div className="mods">
      <span className="mod" data-k="m1">CRM</span><span className="mod" data-k="m2">Ventes</span><span className="mod" data-k="m3">Stock</span><span className="mod" data-k="m4">Facturation</span><span className="mod" data-k="m5">Achats</span><span className="mod" data-k="m6">RH</span>
      </div>
      <div className="o-mail fx" data-k="mail"><span className="o-from">Hôtel Atlas</span><span>Bonjour, pouvez-vous nous faire un devis pour 40 chaises livrées en mai ?</span></div>
      <div className="stages">
      <span className="stage" data-k="s1">Opportunité créée</span>
      <span className="stage" data-k="s2">Client lié, stock vérifié</span>
      <span className="stage" data-k="s3">Devis préparé</span>
      </div>
      <div className="kanban">
      <div className="col" data-k="colA"><h4>Nouveau</h4><div className="lead"><b>Café Central</b><span>Machines à café</span></div></div>
      <div className="col" data-k="colB"><h4>Qualifié</h4><div className="lead"><b>Clinique Anfa</b><span>12 bureaux</span></div></div>
      <div className="col" data-k="colC"><h4>Proposition</h4><div className="lead"><b>Riad Dar Nour</b><span>Linge de maison</span></div></div>
      <div className="col" data-k="colD"><h4>Gagné</h4><div className="lead"><b>Studio Lumière</b><span>Éclairage</span></div></div>
      </div>
      <small className="o-l">ERP Odoo · pipeline du module CRM</small>
    </>
  ),
  immo: () => (
    <>
      <div className="phone">
      <div className="wa-head"><span className="av">IA</span><span>Assistant agence<small>en ligne</small></span></div>
      <div className="wa-body">
      <div className="bubble out fx" data-k="msg">Je veux voir l'appartement 308 Hills, envoie-moi ses détails</div>
      <div className="typing fx" data-k="typing"><i></i><i></i><i></i></div>
      <div className="bubble in prop fx" data-k="reply">
      <img className="prop-ph" src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=640&q=70" alt="Salon de l'appartement 308 Hills" width="640" height="320" loading="lazy" />
      <b>Appartement 308 · Hills</b>
      <span>3 pièces · 112 m² · 4e étage</span>
      <span>Terrasse · parking</span>
      <strong>245 000 €</strong>
      </div>
      </div>
      </div>
      <div className="chain">
      <div className="node" data-k="n1"><b>Agent personnalisé</b><span>mémoire et contexte de l'agent immobilier</span></div>
      <div className="link" data-k="l1"></div>
      <div className="node" data-k="n2"><b>Serveur MCP</b><code data-k="call"></code></div>
      <div className="link" data-k="l2"></div>
      <div className="node" data-k="n3"><b><span className="lock" aria-hidden="true"></span>Couche sécurisée</b><span>identifiants de l'agent · appel authentifié</span></div>
      <div className="link" data-k="l3"></div>
      <div className="node" data-k="n4"><b>CRM</b><div className="row fx" data-k="row"><span>Bien trouvé</span><span>308 Hills</span><span>disponible</span></div></div>
      </div>
    </>
  ),
  ca: () => (
    <>
      <div className="ingest">
      <div className="stream" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div className="lake"><b>Data lake Azure · ADLS</b><span className="count" data-k="count">0</span><small>lignes par jour, environ</small></div>
      </div>
      <div className="chart">
      <div className="chart-h"><b>Volume du domaine B</b><span>comparé à son propre historique</span></div>
      <svg viewBox="0 0 300 110" aria-hidden="true">
      <path className="band" d="M0,34 C40,30 70,40 100,35 C130,30 160,42 200,36 C240,30 270,38 300,34 L300,66 C270,70 240,62 200,68 C160,74 130,62 100,67 C70,72 40,62 0,66 Z"/>
      <path className="line" data-k="line" pathLength="1" d="M0,50 L25,47 L50,54 L75,49 L100,52 L125,46 L150,55 L175,50 L200,53 L225,48 L250,51 L275,58 L300,92"/>
      <circle className="dot" data-k="dot" cx="300" cy="92" r="5"/>
      </svg>
      <div className="alert fx" data-k="alert">Alerte · volume du domaine B sous son historique</div>
      </div>
      <div className="chat">
      <div className="bubble out fx" data-k="q">Pourquoi le domaine B est en alerte aujourd'hui ?</div>
      <div className="bubble in fx" data-k="a"><span data-k="atext"></span></div>
      <div className="kpis fx" data-k="kpis">KPI dans le contexte du modèle : volume · complétude · régularité</div>
      </div>
    </>
  ),
  nomen: () => (
    <>
      <div className="q-input"><span className="lbl">Emploi déclaré</span><span className="typed" data-k="query"></span><span className="caret"></span></div>
      <div className="stages">
      <span className="stage" data-k="s1">1 · RAG : 10 candidats depuis nomenclature.json</span>
      <span className="stage" data-k="s2">2 · Reranker BGE</span>
      </div>
      <ol className="cands" data-k="list"></ol>
    </>
  ),
  hcp: () => (
    <>
      <div className="phone sm">
      <div className="app-head">Assistant HCP <small>LLM local</small></div>
      <div className="bubble out fx" data-k="q">Trouve-moi le taux de chômage à Fès</div>
      <div className="bubble in fx" data-k="a"><span data-k="atext"></span></div>
      </div>
      <div className="side">
      <div className="docs">
      <div className="doc" data-k="d1">Enquête emploi · Fès</div>
      <div className="doc" data-k="d2">Recensement · Fès</div>
      <div className="doc" data-k="d3">Note de conjoncture</div>
      </div>
      <div className="llm" data-k="llm">LLM local · RAG</div>
      <div className="svc">
      <span data-k="s1">Collecte</span><span data-k="s2">Assistant</span><span data-k="s3">Données</span><span data-k="s4">PostgreSQL</span>
      </div>
      <small className="svc-l">microservices Docker · gRPC</small>
      </div>
    </>
  ),
  osint: () => (
    <>
      <div className="os-grid">
      <div className="os-q">
      <div className="pane-h">Recherches</div>
      <ol className="queries" data-k="queries"></ol>
      </div>
      <svg className="os-graph" viewBox="0 0 340 250" aria-hidden="true">
      <g className="edges">
      <line data-k="e1" className="edge ok" x1="170" y1="125" x2="70" y2="48"/>
      <line data-k="e2" className="edge ok" x1="170" y1="125" x2="272" y2="48"/>
      <line data-k="e3" className="edge one" x1="170" y1="125" x2="284" y2="186"/>
      <line data-k="e4" className="edge one" x1="170" y1="125" x2="58" y2="190"/>
      <line data-k="e5" className="edge contra" x1="170" y1="125" x2="170" y2="226"/>
      </g>
      <g className="node target"><circle cx="170" cy="125" r="17"/><text x="170" y="129">LM</text></g>
      <g data-k="n1" className="node org"><circle cx="70" cy="48" r="8"/><text x="70" y="28">Atelier Nord</text><text className="rel" x="112" y="92">présidente</text></g>
      <g data-k="n2" className="node school"><circle cx="272" cy="48" r="8"/><text x="272" y="28">Sciences Po</text><text className="rel" x="228" y="92">a étudié à</text></g>
      <g data-k="n3" className="node pub"><circle cx="284" cy="186" r="8"/><text x="284" y="210">Tribune, Le Monde</text><text className="rel" x="232" y="146">publiée dans</text></g>
      <g data-k="n4" className="node person"><circle cx="58" cy="190" r="8"/><text x="58" y="214">Paul Girard</text><text className="rel" x="104" y="150">co-fondateur</text></g>
      <g data-k="n5" className="node org"><circle cx="170" cy="226" r="8"/><text x="170" y="246">Ville de Lyon</text><text className="rel" x="206" y="186">dates contradictoires</text></g>
      </svg>
      </div>
      <div className="os-legend">
      <span><i className="lg ok"></i>confirmé, plusieurs sources</span>
      <span><i className="lg one"></i>source unique</span>
      <span><i className="lg contra"></i>contradictoire</span>
      </div>
    </>
  ),
  study: () => (
    <>
      <div className="lane" data-k="laneA">
      <div className="bubble out fx" data-k="qa">C'est quoi une dérivée ?</div>
      <div className="route fx" data-k="ra">réponse directe · sans RAG</div>
      <div className="bubble in fx" data-k="aa">Le taux de variation instantané d'une fonction en un point.</div>
      </div>
      <div className="lane" data-k="laneB">
      <div className="bubble out fx" data-k="qb">Que dit mon cours sur le test du χ² ?</div>
      <div className="route tool fx" data-k="rb">outil MCP · rag.search</div>
      <div className="tree fx" data-k="tree">
      <div>Mes cours /</div>
      <div className="t1">Analyse /</div>
      <div className="t1">Statistiques /</div>
      <div className="t2" data-k="hit">ch4_tests.pdf</div>
      </div>
      <div className="bubble in fx" data-k="ab">Ton cours l'utilise pour tester l'indépendance de deux variables qualitatives. <span className="src">Statistiques · ch. 4</span></div>
      </div>
    </>
  ),
  shop: () => (
    <>
      <div className="site">
      <div className="s-head"><b>Boutique</b><span className="s-search" data-k="search"><span data-k="stext">Rechercher un article</span></span></div>
      <div className="grid">
      <div className="card"><div className="ph p1"></div><b>Tapis berbère</b><span>90 €</span></div>
      <div className="card"><div className="ph p2"></div><b>Plateau en cuivre</b><span>18 €</span></div>
      <div className="card" data-match="best"><div className="ph p3"></div><b>Théière en argent</b><span>25 €</span></div>
      <div className="card"><div className="ph p4"></div><b>Lampe en laiton</b><span>42 €</span></div>
      <div className="card" data-match="1"><div className="ph p5"></div><b>Théière en cuivre</b><span>29 €</span></div>
      <div className="card"><div className="ph p6"></div><b>Verres à thé</b><span>12 €</span></div>
      </div>
      </div>
      <div className="widget">
      <div className="app-head">Assistant de la boutique <small>en ligne</small></div>
      <div className="w-body">
      <div className="bubble out fx" data-k="q">Je cherche une théière pour offrir, moins de 30 €</div>
      <div className="route tool fx" data-k="look">recherche dans le catalogue</div>
      <div className="bubble in fx" data-k="a"><span data-k="atext"></span></div>
      </div>
      </div>
    </>
  ),
  bank: () => (
    <>
      <div className="dag">
      <span className="task" data-k="t1">Scraping</span><i data-k="e1"></i>
      <span className="task" data-k="t2">PostgreSQL · dbt</span><i data-k="e2"></i>
      <span className="task" data-k="t3">Nettoyage Python</span><i data-k="e3"></i>
      <span className="task" data-k="t4">Sentiment NLP</span>
      </div>
      <small className="dag-l">DAG Airflow · Docker</small>
      <div className="reviews" data-k="reviews"></div>
      <div className="branches">
      <div className="br"><b>Agence Maârif</b><div className="bar"><i className="pos" data-k="bp1"></i><i className="neg" data-k="bn1"></i></div></div>
      <div className="br"><b>Agence Agdal</b><div className="bar"><i className="pos" data-k="bp2"></i><i className="neg" data-k="bn2"></i></div></div>
      </div>
    </>
  ),
  svm: () => (
    <>
      <svg viewBox="0 0 300 190" data-k="plot" aria-hidden="true">
      <g data-k="pts"></g>
      <path className="bd" data-k="b1" d="M60,60 C120,30 200,70 190,120 C180,165 90,170 60,130 C40,100 40,75 60,60 Z"/>
      <path className="bd" data-k="b2" d="M70,55 C150,20 230,90 200,140 C170,185 70,160 55,120 C45,90 50,65 70,55 Z"/>
      <path className="bd best" data-k="b3" d="M62,62 C110,32 175,48 185,92 C195,135 150,168 100,158 C60,150 38,118 44,92 C48,76 52,68 62,62 Z"/>
      </svg>
      <div className="svm-foot">
      <span className="trial" data-k="trial">grid search</span>
      <div className="recall"><span>rappel</span><div className="rbar"><i data-k="rbar"></i></div><b data-k="rval">·</b></div>
      </div>
      <div className="legend"><span><i className="b"></i>bénigne</span><span><i className="m"></i>maligne</span></div>
    </>
  ),
  attn: () => (
    <>
      <svg className="arcs" data-k="arcs" aria-hidden="true"></svg>
      <div className="tokens" data-k="tokens"><span>Le</span><span>chat</span><span>dort</span><span>parce</span><span>qu'</span><span className="focus">il</span><span>est</span><span>fatigué</span></div>
      <p className="attn-cap" data-k="cap">« il » regarde surtout « chat »</p>
    </>
  ),
};
