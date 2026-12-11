
console.log("script.js ir pieslēgts");
// Skripts ir ievietots body beigās, lai HTML elementi būtu izveidoti DOM-ā pirms
// JS tos mēģina atrast ar getElementById - citādi tie būtu null.

const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const zina = document.getElementById("zina");
const saraksts = document.getElementById("saraksts");

console.log(ievade, poga, zina, saraksts);
// Ja tādas id nav, getElementById atgriež null.

poga.addEventListener("click", function () {
    const teksts = ievade.value.trim();

    if (teksts === "") {
        zina.textContent = "Ieraksti uzdevumu!";
        return;
    }
    zina.textContent = "";

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = teksts;
    // textContent lietotāja tekstam, lai pārlūks to parādītu kā parastu tekstu, ne
    // kā HTML kodu (piem. "<b>tests</b>" paliktu redzams kā teksts, nevis treknraksts) -
    // innerHTML ļautu lietotājam ieviest savu HTML/skriptu (drošības risks).

    const dzestPoga = document.createElement("button");
    dzestPoga.type = "button";
    dzestPoga.textContent = "Dzēst";
    dzestPoga.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(dzestPoga);

    li.addEventListener("click", function (e) {
        if (e.target === dzestPoga) return;
        li.classList.toggle("izdarits");
    });

    saraksts.appendChild(li);

    ievade.value = "";
    ievade.focus();
});

// F5: saraksts pazūd, paliek tikai sākotnēji HTML-ā ierakstītais (tukšs).
// Uzdevumi eksistēja tikai DOM-ā (atmiņā), nekas netika saglabāts (piem. localStorage),
// tāpēc pēc lapas pārlādes tie ir pazuduši.
