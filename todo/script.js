console.log("script.js ir pieslēgts");
// skripts ir body beigās, lai HTML elementi jau būtu ielādēti, kad JS tos meklē.
// ja skripts būtu head, getElementById vēl neko neatrastu

const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const zina = document.getElementById("zina");
const saraksts = document.getElementById("saraksts");

console.log(ievade, poga, zina, saraksts);
// ja tāda id nav (piem. kļūda vienā burtā), getElementById atgriež null.
// Console tad rāda: Cannot read properties of null (reading 'addEventListener')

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
    // ar textContent <b>tests</b> parādās kā parasts teksts.
    // ar innerHTML tas kļuva trekns, jo pārlūks to nolasa kā HTML kodu.
    // lietotāja tekstam textContent, citādi var ielikt lapā savu HTML vai skriptu

    const dzestPoga = document.createElement("button");
    dzestPoga.type = "button";
    dzestPoga.textContent = "Dzēst";
    dzestPoga.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(dzestPoga);

    li.addEventListener("click", function (event) {
        if (event.target === dzestPoga) return;
        li.classList.toggle("izdarits");
    });
    // otrais klikšķis klasi noņem, svītra pazūd

    saraksts.appendChild(li);

    ievade.value = "";
    ievade.focus();
});

// Enter laukā strādā kā poga
ievade.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        poga.click();
    }
});

// pēc F5 saraksts ir tukšs. uzdevumi bija tikai lapā, nekur netika saglabāti,
// un lapa ielādējas no jauna no index.html, kur ul ir tukšs
