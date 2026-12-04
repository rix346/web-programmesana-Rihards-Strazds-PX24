let uzdevumi = [
    { teksts: "Iemācīties JS masīvus", izdarits: true },
    { teksts: "Pabeigt N13 uzdevumu", izdarits: false },
    { teksts: "Izlabot CSS stilus", izdarits: false },
];

const saglabatie = localStorage.getItem("n13-uzdevumi");
if (saglabatie !== null) {
    uzdevumi = JSON.parse(saglabatie);
}

console.log(uzdevumi.length, uzdevumi[0], uzdevumi[0].teksts, uzdevumi[1].izdarits);
// Viens masīvs ar objektiem, ne divi masīvi: teksts un izdarits paliek kopā
// pie tā paša elementa - splice/push vienā masīvā nevar izsaukt divu masīvu
// indeksus nesaskanā, kā tas var notikt ar divām paralēlām kolekcijām.

const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const dzestIzdaritosPoga = document.getElementById("dzest-izdaritos");
const zina = document.getElementById("zina");
const skaits = document.getElementById("skaits");
const saraksts = document.getElementById("saraksts");

function zimetSarakstu() {
    saraksts.innerHTML = "";

    let izdaritiSkaits = 0;

    for (let i = 0; i < uzdevumi.length; i++) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = uzdevumi[i].teksts;
        li.appendChild(span);

        if (uzdevumi[i].izdarits) {
            li.classList.add("izdarits");
            izdaritiSkaits++;
        }

        const dzestPoga = document.createElement("button");
        dzestPoga.type = "button";
        dzestPoga.textContent = "Dzēst";
        dzestPoga.addEventListener("click", function (event) {
            event.stopPropagation();
            uzdevumi.splice(i, 1);
            zimetSarakstu();
        });
        li.appendChild(dzestPoga);

        li.addEventListener("click", function () {
            uzdevumi[i].izdarits = !uzdevumi[i].izdarits;
            zimetSarakstu();
        });

        saraksts.appendChild(li);
    }

    skaits.textContent = "Uzdevumi: " + uzdevumi.length + ", izdarīti: " + izdaritiSkaits;

    localStorage.setItem("n13-uzdevumi", JSON.stringify(uzdevumi));
}

poga.addEventListener("click", function () {
    const teksts = ievade.value.trim();

    if (teksts === "") {
        zina.textContent = "Ieraksti uzdevumu!";
        return;
    }
    zina.textContent = "";

    uzdevumi.push({ teksts: teksts, izdarits: false });
    zimetSarakstu();

    ievade.value = "";
    ievade.focus();
});

ievade.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        poga.click();
    }
});

dzestIzdaritosPoga.addEventListener("click", function () {
    // No beigām uz priekšu, lai splice nemaina priekšā esošo elementu indeksus,
    // kamēr cilpa pie tiem vēl nav tikusi.
    for (let i = uzdevumi.length - 1; i >= 0; i--) {
        if (uzdevumi[i].izdarits) {
            uzdevumi.splice(i, 1);
        }
    }
    zimetSarakstu();
});

zimetSarakstu();

// localStorage ir pārlūka/ierīces lokāls - telefona un datora pārlūkiem ir
// atšķirīgs storage, tāpēc telefonā pievienots uzdevums datorā nav redzams.
