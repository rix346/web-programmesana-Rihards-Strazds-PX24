// 1. Masīvs ar 5 hobijiem - "Šahs" sākas ar Š.
const hobiji = ["Šahs", "Lasīšana", "Ceļošana", "Fotografēšana", "Skriešana"];

console.log(hobiji.length, hobiji[0], hobiji[5]);
// hobiji[5] ir undefined, jo masīvā ir tikai 5 elementi ar indeksiem 0-4.
// Pēdējā hobija indekss ir 4 (nevis 5), jo masīvu indeksācija sākas no 0:
// length ir 5 (elementu skaits), bet pēdējā elementa indekss = length - 1 = 4.

// 2. Cilpa, kas izvada katru hobiju ar tā indeksu.
for (let i = 0; i < hobiji.length; i++) {
    console.log(i, hobiji[i]);
}
// Lietoju hobiji.length, nevis cipara 5, lai cilpa automātiski pielāgotos
// masīva lielumam - ja hobiju skaits mainās (push/splice), cilpai nav
// jālabo robeža "ar roku", citādi tā var izlaist vai pārsniegt masīvu.
// (Ja < nomaina uz <=, i sasniedz arī 5 un klāt nāk rinda "5 undefined".)

const saraksts = document.getElementById("saraksts");
const skaits = document.getElementById("skaits");
const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const zina = document.getElementById("zina");
const jauktPoga = document.getElementById("jaukt");
const kartotPoga = document.getElementById("kartot");

// 3. Zīmē sarakstu no masīva uz lapas <ul>.
function zimetSarakstu() {
    saraksts.innerHTML = "";
    // Ja šo rindu izkomentē un zimetSarakstu() izsauc divreiz, saraksts
    // dubultojas (10 rindas 5 hobijiem), jo vecie <li> paliek un klāt
    // nāk jauni - innerHTML = "" tos vispirms iztīra.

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
    // F12 -> Elements rāda <li> elementus, jo tie tagad eksistē DOM-ā;
    // Ctrl+U (lapas avots) tos nerāda, jo tur redzams tikai sākotnējais
    // HTML fails (tukšs <ul>), nevis tas, ko JS pievienojis pēc ielādes.
}

// 4. Pievienot jaunu hobiju.
poga.addEventListener("click", function () {
    const teksts = ievade.value.trim();

    if (teksts === "") {
        zina.textContent = "Ieraksti hobiju!";
        return;
    }
    zina.textContent = "";

    hobiji.push(teksts);
    zimetSarakstu();

    console.log(hobiji);
    // Console rāda, ka masīvs ir paaugies par 1 elementu.

    ievade.value = "";
    ievade.focus();
});

// 5. Sajaukt hobijus (Fisher-Yates).
jauktPoga.addEventListener("click", function () {
    for (let i = hobiji.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const k = hobiji[i];
        hobiji[i] = hobiji[j];
        hobiji[j] = k;
    }
    zimetSarakstu();
});
// j vienmēr ir no 0 līdz i (ieskaitot), jo Math.random() atgriež skaitli
// [0, 1), to reizinot ar (i + 1) un noapaļojot uz zemu ar Math.floor,
// iegūst veselu skaitli no 0 līdz i - tā vēl nesajauktie elementi (indeksi
// virs i jau ir sakārtoti) netiek skarti vēlreiz.
// k ir pagaidu mainīgais, kas notur hobiji[i] vērtību maiņas brīdī -
// citādi, pārrakstot hobiji[i], tā oriģinālā vērtība pazustu, pirms to
// var ierakstīt hobiji[j] vietā.

// 6. Kārtot hobijus alfabētiski (A-Z), ar latviešu burtiem (Ā, Š, Ž...) korekti.
kartotPoga.addEventListener("click", function () {
    hobiji.sort(function (a, b) {
        return a.localeCompare(b, "lv");
    });
    zimetSarakstu();
});
// hobiji.sort() bez funkcijas sakārtotu pēc Unicode kodu vērtībām - tad
// "Šahs" (Š = U+0160) nonāktu nepareizā vietā (pirms "A"), jo diakritiskie
// burti Unicode tabulā atrodas tālu no pamata alfabēta. localeCompare ar
// "lv" lietas latviešu alfabēta kārtību, kur Š, Ž, Ā u.tml. ieņem savu
// pareizo vietu starp parastajiem burtiem.

// 7. Dzēst hobiju (click apstrādātājs katram <li> ir izveidots iekš zimetSarakstu()).
// Pēc "Sajaukt" nospiešanas un dzēšanas pazūd tā rinda, kurā dzēšanas brīdī
// bija konkrētais hobijs (splice(i, 1) dzēš pēc pašreizējā stāvokļa indeksa,
// ne pēc sākotnējā), jo i katru reizi tiek pārrēķināts no jauna zimetSarakstu() iekšā.
// Pēc F5 (lapas pārlādes) paliek tikai sākotnējie 5 hobiji no koda - visi
// pievienotie/dzēstie/sajauktie bija tikai atmiņā (masīvā), nekas netika
// saglabāts (piem. localStorage), tāpēc pārlādējot skripts sākas no jauna.

zimetSarakstu();
