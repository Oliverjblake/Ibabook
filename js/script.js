// alle scenarierne ligger her - startede med at have dem i HTML men det blev for rodet
const scenes = [
  {
    type: "intro",
    title: "Kan du klare en studiedag på sociale medier?",
    author: "Ibabook Tryghedspatrulje",
    image: "img/tryghedspatrulje.png",
    text: 'Du er studerende, din kaffe er lunken, og dit feed er fyldt med links, tilbud og folk der \u201elige har fundet eksamensnoter\u201f. Kan du overleve dagen uden at give dine data væk?',
    visual: "🛡️",
    choices: [
      { text: "Start spillet", points: 0, feedback: "Klar! Brug hjernen før tommelfingeren.", tip: "Tjek altid afsender, link og profil, før du klikker.", badge: null }
    ]
  },
  {
    title: "Ny venneanmodning",
    author: "Samantha Fra klassen",
    image: "img/samantha.png",
    // lidt creepy scenarie men realistisk nok
    text: 'Samantha skriver: \u201eHej, vi går vist på samme hold? Jeg har samlet ALLE eksamensnoter, lærernes hemmelige slides og svarene på livet her: bit.ly/noter-helt-legit\u201f. Profilen har ét billede og nul vibe.',
    visual: "👤",
    choices: [
      { text: "Klik. Noter er noter.", points: -20, feedback: 'Av. \u201eAlle eksamensnoter\u201f viste sig at være en login-side med flere røde flag end en fodboldkamp.', tip: "Falske profiler bruger ofte studie-relationer til at virke troværdige.", badge: null },
      { text: "Tjek profilen som en digital detektiv", points: 15, feedback: "Godt valg. Profilen er ny, tom og lidt for ivrig med links.", tip: "Tjek fælles venner, aktivitet og om beskeden lyder naturlig.", badge: "Profil-detektiv" },
      { text: "Ignorér. Ingen deler gode noter så nemt.", points: 8, feedback: "Fint valg. Du undgik risikoen og beholdt din digitale værdighed.", tip: "Ignorér ukendte profiler, hvis noget føles sketchy.", badge: null }
    ]
  },
  {
    title: "Tagget i et opslag",
    author: "Mads Mikkelsen",
    image: "img/mads.png",
    text: 'Mads har tagget dig: \u201eEr det dig på billedet?? 😳\u201f. Billedet loader ikke, men panikken gør. Der er selvfølgelig et kort link.',
    visual: "🏷️",
    choices: [
      { text: "Klik hurtigere end fornuften vågner", points: -25, feedback: "Risiko: Siden bad dig logge ind igen. Det er phishing forklædt som drama.", tip: "Hvis et opslag spiller på panik eller nysgerrighed, så stop op.", badge: null },
      { text: "Skriv til Mads først", points: 18, feedback: 'Godt valg. Mads svarer: \u201eNej bro, min konto er blevet misbrugt.\u201f Du reddede både dine data og lidt af Mads\' værdighed.', tip: "Kontakt personen direkte, før du klikker på mærkelige links.", badge: "Link-ninja" },
      { text: "Anmeld opslaget", points: 12, feedback: "Smukt. Internettet blev cirka 0,0001% tryggere.", tip: "Anmeld opslag, der lokker med mistænkelige links.", badge: "Spam-sherif" }
    ]
  },
  {
    title: "Konkurrence i feedet",
    author: "StudieDeals Danmark",
    image: "img/penge.jpeg",
    text: '\u201eVind et gavekort på 2.000 kr. til studiebøger! Skriv navn, mail, studie, telefonnummer og din yndlingssovs i kommentaren.\u201f',
    visual: "🎁",
    choices: [
      { text: "Kommentér alt. Studiebøger er dyre.", points: -18, feedback: "Du vandt ikke gavekortet. Til gengæld vandt du 14 spam-mails og en meget personlig phishing-besked.", tip: "Del ikke personlige oplysninger i offentlige kommentarfelter.", badge: null },
      { text: "Undersøg siden først", points: 15, feedback: "Godt valg. Siden mangler kontaktinfo, vilkår og alt det kedelige, der faktisk gør den troværdig.", tip: "Ægte konkurrencer har normalt klare betingelser og en tydelig afsender.", badge: "Konkurrence-kritiker" },
      // det her er det dovne valg men ok
      { text: "Like, men hold dine data for dig selv", points: 5, feedback: "Okay valg. Du delte ikke data, men gav stadig en tvivlsom side lidt kærlighed.", tip: "Undgå at interagere med sider, der indsamler data uklart.", badge: null }
    ]
  },
  {
    title: "Billede fra gruppearbejde",
    author: "Din studiegruppe",
    image: "img/studiegruppe.png",
    text: 'Du vil poste et billede fra gruppearbejdet. På bordet ses kaffe, panik, navne, mails og en Teams-chat, hvor nogen har skrevet: \u201evi starter bare i morgen\u201f.',
    visual: "📸",
    choices: [
      { text: "Post det. Æstetik før sikkerhed.", points: -15, feedback: "Flot billede. Desværre fik hele internettet også jeres mails, deadline og beviset på, at ingen havde læst briefet.", tip: "Tjek altid billeder for skærme, navne, e-mails og dokumenter i baggrunden.", badge: null },
      { text: "Slør oplysninger først", points: 18, feedback: "Stærkt. Du reddede opslaget uden at smide gruppens data på gaden.", tip: "Slør følsomme oplysninger, før du deler billeder online.", badge: "Screenshot-sanitizer" },
      { text: "Send kun i privat gruppe", points: 10, feedback: "Bedre valg. Du begrænser, hvem der kan se billedet.", tip: "Privat deling er bedre end offentlig deling, men tjek stadig indholdet først.", badge: null }
    ]
  },
  {
    title: "Login med social konto",
    author: "SuperStudieRabat",
    image: "img/penge.jpeg",
    text: 'Du klikker på en side med \u201egratis studierabat\u201f. Den vil have dig til at logge ind med Ibabook og give adgang til profil, e-mail og venneliste. Helt casual.',
    visual: "🔐",
    choices: [
      { text: "Log ind. Rabat er rabat.", points: -20, feedback: "Du gav en ukendt side adgang til dine oplysninger. Det er ikke rabat, det er datagymnastik.", tip: "Tjek altid hvilke tilladelser en app beder om.", badge: null },
      { text: "Tjek URL og tilladelser", points: 18, feedback: "Godt valg. Siden bad om mere adgang end nødvendigt.", tip: "Giv kun adgang til apps og sider, du stoler på.", badge: "Privatlivspro" },
      { text: "Luk siden og behold dine data", points: 12, feedback: "Fornuftigt. Din SU overlever nok uden den mystiske rabat.", tip: "Hvis siden virker ukendt, så luk den og find tilbuddet via en officiel kanal.", badge: "Klik-bremseren" }
    ]
  },
  {
    title: "Besked fra support",
    author: "Ibabook Support",
    image: "img/iba logo.png",
    text: 'Du får en besked: \u201eDin konto bliver lukket om 30 minutter. Bekræft identitet her.\u201f Den lyder presset, fordi den gerne vil have dig til at glemme at tænke.',
    visual: "⚠️",
    choices: [
      { text: "Klik. Jeg elsker panik.", points: -25, feedback: "Du klikkede hurtigere end skolens Wi-Fi kan disconnecte. Beskeden brugte pres og frygt som lokkemad.", tip: "Gå selv til platformens indstillinger i stedet for at bruge links i beskeder.", badge: null },
      { text: "Åbn Ibabook selv og tjek kontoen", points: 20, feedback: "Perfekt. Ingen advarsel i appen. Beskeden var falsk.", tip: "Sikkerhedsbeskeder bør tjekkes direkte på den officielle platform.", badge: "To-faktor-troldmand" },
      { text: "Slet beskeden", points: 10, feedback: "Fint valg. Du undgik linket, men kunne også have anmeldt beskeden.", tip: "Slet eller anmeld beskeder, der forsøger at presse dig.", badge: null }
    ]
  }
];

// startværdier - score begynder i midten så man kan gå begge veje
let currentSceneIndex = 0;
let score = 50;
let badges = [];

// henter alle de elementer jeg skal bruge
const sceneTitle = document.querySelector("#sceneTitle");
const sceneContent = document.querySelector("#sceneContent");
const choices = document.querySelector("#choices");
const feedback = document.querySelector("#feedback");
const scoreValue = document.querySelector("#scoreValue");
const sideScore = document.querySelector("#sideScore");
const badgeCount = document.querySelector("#badgeCount");
const progressBar = document.querySelector("#progressBar");
const startGameBtn = document.querySelector("#startGameBtn");

// sikrer at scoren aldrig går under 0 eller over 100
function clampScore(value) {
  return Math.max(0, Math.min(100, value));
}

// opdaterer score, badges og progress i toppen
function updateStats() {
  scoreValue.textContent = score;
  sideScore.textContent = score;
  badgeCount.textContent = badges.length;
  // progress regnet ud fra hvor langt man er i scenarierne
  const progress = (currentSceneIndex / (scenes.length - 1)) * 100;
  progressBar.style.width = `${progress}%`;
}

function renderScene() {
  const scene = scenes[currentSceneIndex];
  sceneTitle.textContent = scene.title;
  feedback.classList.add("hidden");
  feedback.innerHTML = "";

  // bygger HTML til selve scenariet - ligner et facebook-opslag
  sceneContent.innerHTML = `
    <article class="scenario-post">
      <div class="scenario-post__head">
        ${scene.image ? `<div class="avatar avatar--page avatar--page-image"><img src="${scene.image}" alt="${scene.author}" /></div>` : `<div class="avatar avatar--page">${scene.visual}</div>`}
        <div>
          <strong>${scene.author}</strong>
          <p>Netop nu · 🌐</p>
        </div>
      </div>
      <p>${scene.text}</p>
    </article>
  `;

  choices.innerHTML = "";
  scene.choices.forEach((choice) => {
    const button = document.createElement("button");
    // første scene er intro, der skal knappen se anderledes ud
    button.className = currentSceneIndex === 0 ? "choice-btn choice-btn--primary" : "choice-btn";
    button.textContent = choice.text;
    button.addEventListener("click", () => handleChoice(choice));
    choices.appendChild(button);
  });

  updateStats();
}

// når brugeren klikker på et valg, opdaterer vi point og feedback
function handleChoice(choice) {
  score = clampScore(score + choice.points);

  // badge tilføjes kun hvis man ikke allerede har det
  if (choice.badge && !badges.includes(choice.badge)) {
    badges.push(choice.badge);
  }

  const pointClass = choice.points >= 0 ? "positive" : "negative";
  const pointText = choice.points >= 0 ? `+${choice.points} point` : `${choice.points} point`;

  feedback.classList.remove("hidden");
  feedback.innerHTML = `
    <span class="feedback__points ${pointClass}">${pointText}</span>
    <p><strong>${choice.feedback}</strong></p>
    <p>Tip: ${choice.tip}</p>
    ${choice.badge ? `<p class="badge-unlocked">🏅 Badge låst op: ${choice.badge}</p>` : ""}
    <button class="continue-btn">${currentSceneIndex === scenes.length - 1 ? "Se din digitale skæbne" : "Fortsæt"}</button>
  `;

  choices.innerHTML = "";
  updateStats();

  // lytter på fortsæt-knappen og sender videre til næste scene
  feedback.querySelector(".continue-btn").addEventListener("click", () => {
    if (currentSceneIndex < scenes.length - 1) {
      currentSceneIndex += 1;
      renderScene();
    } else {
      renderResult();
    }
  });
}

// viser slutresultatet baseret på den endelige score
function renderResult() {
  progressBar.style.width = "100%";

  // tre mulige udfald afhængig af score
  let title = "";
  let description = "";

  if (score >= 80) {
    title = "Digitalt overlevelsesgeni";
    description = "Du klikker ikke bare på ting. Du vurderer, tænker og beskytter dine data. IT-afdelingen fælder en stille tåre af stolthed.";
  } else if (score >= 50) {
    title = "Halv skeptiker, halv kaos";
    description = "Du traf flere gode valg, men lod også nysgerrigheden vinde et par gange. Din digitale mavefornemmelse skal bare trænes lidt.";
  } else {
    title = "Klikglad katastrofe";
    description = "Du klikkede på lidt for meget. Heldigvis var det kun et spil. I virkeligheden ville IT nok bede dig tage en dyb indånding og skifte password.";
  }

  sceneTitle.textContent = "Resultat";
  sceneContent.innerHTML = `
    <article class="result-card">
      <div class="result-card__score">${score}/100</div>
      <h2>${title}</h2>
      <p>${description}</p>
      <div class="badge-list">
        ${badges.length ? badges.map((badge) => `<span>🏅 ${badge}</span>`).join("") : "<span>Ingen badges endnu — men alle kan få et comeback.</span>"}
      </div>
      <ul>
        <li>Klik ikke på links fra ukendte profiler eller beskeder.</li>
        <li>Tjek altid afsender, profil og URL, før du logger ind.</li>
        <li>Del ikke e-mail, studieoplysninger eller telefonnummer offentligt.</li>
        <li>Brug privatlivsindstillinger og to-faktor-godkendelse.</li>
        <li>Hvis noget virker for godt til at være sandt, er det nok også lidt for sketchy.</li>
      </ul>
    </article>
  `;

  choices.innerHTML = `<button class="choice-btn choice-btn--primary" id="restartBtn">Prøv igen og klik mindre kaotisk</button>`;
  feedback.classList.add("hidden");
  updateStats();

  document.querySelector("#restartBtn").addEventListener("click", restartGame);
}

// nulstiller alt og starter forfra
function restartGame() {
  currentSceneIndex = 0;
  score = 50;
  badges = []; // tøm badges array
  renderScene();
}

// den her knap starter spillet fra composer-boksen øverst
startGameBtn.addEventListener("click", restartGame);

// kør den første scene med det samme siden loader
renderScene();
