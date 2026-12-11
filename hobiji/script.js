const hobiji = ["Programmēšana", "Treniņi zālē", "Ceļošana", "Šahs", "Ēdiena gatavošana"];

console.log(hobiji.length, hobiji[0], hobiji[5]);
// hobiji.length ir 5, hobiji[5] ir undefined.
// pēdējā hobija indekss ir 4, jo skaitīšana sākas no 0 (0, 1, 2, 3, 4)

for (let i = 0; i < hobiji.length; i++) {
    console.log(i, hobiji[i]);
}
// ar <= klāt nāca rinda "5 undefined".
// hobiji.length nevis 5, jo hobiju skaits mainās (push, splice), un cilpai jāiet tik reižu, cik to ir tagad

const saraksts = document.getElementById("saraksts");
const skaits = document.getElementById("skaits");
const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const zina = document.getElementById("zina");
const jauktPoga = document.getElementById("jaukt");
const kartotPoga = document.getElementById("kartot");

function zimetSarakstu() {
    saraksts.innerHTML = "";
    // bez šīs rindas, izsaucot funkciju divreiz, bija 10 rindas, jo vecās palika

    for (let i = 0; i < hobiji.length; i++) {
        const li = document.createElement("li");
        li.textContent = hobiji[i];

        const dzestPoga = document.createElement("button");
        dzestPoga.type = "button";
        dzestPoga.textContent = "Dzēst";
        dzestPoga.addEventListener("click", function () {
            hobiji.splice(i, 1);
            zimetSarakstu();
        });

        li.appendChild(dzestPoga);
        saraksts.appendChild(li);
    }

    skaits.textContent = "Hobiji: " + hobiji.length;
}
// Ctrl+U rāda tukšu ul, jo tas ir oriģinālais HTML fails.
// F12 Elements rāda li, jo tie ir DOM, ko JS pielika pēc ielādes

poga.addEventListener("click", function () {
    const teksts = ievade.value.trim();

    if (teksts === "") {
        zina.textContent = "Ieraksti hobiju!";
        return;
    }
    zina.textContent = "";

    hobiji.push(teksts);
    zimetSarakstu();
    // Console hobiji: masīvā par vienu elementu vairāk

    ievade.value = "";
    ievade.focus();
});

// sajaukt (Fisher-Yates no w3schools)
jauktPoga.addEventListener("click", function () {
    for (let i = hobiji.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const k = hobiji[i];
        hobiji[i] = hobiji[j];
        hobiji[j] = k;
    }
    zimetSarakstu();
});
// Math.random() dod skaitli no 0 līdz 0.999..., reizinot ar (i + 1) un noapaļojot
// uz leju ar Math.floor sanāk no 0 līdz i.
// k ir pagaidu mainīgais. bez tā, ierakstot hobiji[j] vietā hobiji[i], vecā vērtība pazustu

kartotPoga.addEventListener("click", function () {
    hobiji.sort(function (a, b) {
        return a.localeCompare(b, "lv");
    });
    zimetSarakstu();
});
// ar sort() bez funkcijas Ēdiena gatavošana un Šahs nonāca pašās beigās.
// sort() salīdzina pēc Unicode kodiem, un Ē, Š tur ir aiz visiem parastajiem burtiem.
// localeCompare ar "lv" kārto pēc latviešu alfabēta: C, Ē, P, Š, T

// dzēšot pēc "Sajaukt" pazūd īstā rinda, jo zimetSarakstu() katru reizi zīmē no jauna
// un i ir rindas vieta masīvā tieši tagad.
// pēc F5 paliek tikai 5 hobiji no koda. pievienotie bija tikai masīvā atmiņā,
// pārlādējot skripts sākas no jauna

zimetSarakstu();
