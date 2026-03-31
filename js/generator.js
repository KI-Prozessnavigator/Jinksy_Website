const generatorInput = document.getElementById("generatorInput");
const generateButton = document.getElementById("generateButton");
const generatorLoading = document.getElementById("generatorLoading");
const generatorResult = document.getElementById("generatorResult");

const motifs = [
  {
    name: "Rose",
    style: "Fine Line",
    keywords: ["rose", "rosa", "blume", "flower"],
    svg: `<svg viewBox="0 0 120 120"><path d="M60 20 C40 20 30 35 40 48 C20 52 20 80 45 85 C42 100 65 108 76 92 C95 95 108 72 90 60 C100 44 80 25 60 20 Z"></path><path d="M60 90 L60 110"></path></svg>`,
  },
  {
    name: "Wolf",
    style: "Black & Grey",
    keywords: ["wolf", "wölfe", "wulf"],
    svg: `<svg viewBox="0 0 120 120"><path d="M20 90 L40 30 L60 50 L80 30 L100 90 Z"></path><path d="M50 70 L70 70"></path></svg>`,
  },
  {
    name: "Löwe",
    style: "Illustrative",
    keywords: ["löwe", "lion", "leo"],
    svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="55" r="20"></circle><path d="M30 55 L20 40 M90 55 L100 40 M60 25 L60 10"></path></svg>`,
  },
  {
    name: "Kompass",
    style: "Fine Line",
    keywords: ["kompass", "compass", "richtung"],
    svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="34"></circle><path d="M60 30 L70 60 L60 90 L50 60 Z"></path></svg>`,
  },
  {
    name: "Schmetterling",
    style: "Dotwork",
    keywords: ["schmetterling", "butterfly", "flügel"],
    svg: `<svg viewBox="0 0 120 120"><path d="M60 40 L40 30 L30 60 L60 70"></path><path d="M60 40 L80 30 L90 60 L60 70"></path><path d="M60 40 L60 90"></path></svg>`,
  },
  {
    name: "Skull",
    style: "Black & Grey",
    keywords: ["skull", "schädel", "totenkopf"],
    svg: `<svg viewBox="0 0 120 120"><rect x="35" y="30" width="50" height="50" rx="12"></rect><circle cx="50" cy="55" r="6"></circle><circle cx="70" cy="55" r="6"></circle><path d="M45 85 L75 85"></path></svg>`,
  },
  {
    name: "Drache",
    style: "Illustrative",
    keywords: ["drache", "dragon"],
    svg: `<svg viewBox="0 0 120 120"><path d="M20 70 Q50 20 90 40 Q100 70 70 90 Q40 110 20 70 Z"></path></svg>`,
  },
  {
    name: "Schlange",
    style: "Fine Line",
    keywords: ["schlange", "snake", "serpent"],
    svg: `<svg viewBox="0 0 120 120"><path d="M20 80 Q40 40 60 80 T100 80"></path><circle cx="98" cy="78" r="3"></circle></svg>`,
  },
  {
    name: "Adler",
    style: "Black & Grey",
    keywords: ["adler", "eagle"],
    svg: `<svg viewBox="0 0 120 120"><path d="M20 60 L60 40 L100 60 L60 80 Z"></path><path d="M60 40 L60 20"></path></svg>`,
  },
  {
    name: "Herz",
    style: "Fine Line",
    keywords: ["herz", "heart", "love"],
    svg: `<svg viewBox="0 0 120 120"><path d="M30 50 Q30 30 50 30 Q60 30 60 45 Q60 30 70 30 Q90 30 90 50 Q90 70 60 90 Q30 70 30 50 Z"></path></svg>`,
  },
  {
    name: "Anker",
    style: "Script / Lettering",
    keywords: ["anker", "anchor", "maritim"],
    svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="26" r="8"></circle><path d="M60 34 L60 80"></path><path d="M30 70 Q60 100 90 70"></path><path d="M40 70 L20 60"></path><path d="M80 70 L100 60"></path></svg>`,
  },
];

const normalize = (value) => value.toLowerCase().trim();

const renderMotif = (motif) => {
  if (!generatorResult) return;
  generatorResult.innerHTML = `
    <div class="generator-card">
      <div class="generator-preview">${motif.svg}</div>
      <div class="generator-meta">
        <h3>${motif.name}</h3>
        <p>Empfohlener Stil: ${motif.style}</p>
        <button class="btn btn-ghost" type="button">Termin anfragen</button>
      </div>
    </div>
  `;
};

const pickMotif = (inputValue) => {
  const value = normalize(inputValue || "");
  if (!value) {
    return motifs[Math.floor(Math.random() * motifs.length)];
  }
  const match = motifs.find((motif) =>
    motif.keywords.some((keyword) => value.includes(keyword))
  );
  return match || motifs[Math.floor(Math.random() * motifs.length)];
};

const handleGenerate = () => {
  if (!generatorLoading || !generatorResult) return;
  generatorLoading.hidden = false;
  generatorResult.innerHTML = "";
  const selected = pickMotif(generatorInput ? generatorInput.value : "");
  setTimeout(() => {
    generatorLoading.hidden = true;
    renderMotif(selected);
  }, 1500);
};

if (generateButton) {
  generateButton.addEventListener("click", handleGenerate);
}
