let uzdevumi = [
    { teksts: "Iemācīties JS masīvus", izdarits: true },
    { teksts: "Pabeigt N13 uzdevumu", izdarits: false },
    { teksts: "Izlabot CSS stilus", izdarits: false },
];
// viens masīvs ar objektiem, jo teksts un izdarits ir kopā vienā elementā.
// ar diviem masīviem pēc splice būtu jāatceras izdzēst no abiem,
// citādi ķeksīši nobīdās pie cita uzdevuma

const saglabatie = localStorage.getItem("n13-uzdevumi");
if (saglabatie !== null) {
    uzdevumi = JSON.parse(saglabatie);
}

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
        // bez stopPropagation klikšķis uz Dzēst uzpeld līdz li. pēc splice uzdevumi[i]
        // jau ir nākamais uzdevums, tāpēc tas pats nosvītrojās. dzēšot pēdējo,
        // uzdevumi[i] ir undefined un Console sarkana kļūda
        li.appendChild(dzestPoga);

        li.addEventListener("click", function () {
            uzdevumi[i].izdarits = !uzdevumi[i].izdarits;
            zimetSarakstu();
        });
        // ar tikai li.classList.toggle("izdarits") svītra pazuda, kad pievienoju jaunu
        // uzdevumu. zimetSarakstu() zīmē visu no masīva, bet masīvā izdarits palika false

        saraksts.appendChild(li);
    }

    skaits.textContent = "Uzdevumi: " + uzdevumi.length + ", izdarīti: " + izdaritiSkaits;

    localStorage.setItem("n13-uzdevumi", JSON.stringify(uzdevumi));
}
// bez JSON.stringify Application rādīja [object Object],[object Object],...
// pēc F5 JSON.parse meta kļūdu (nav derīgs JSON) un lapa palika tukša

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
    for (let i = uzdevumi.length - 1; i >= 0; i--) {
        if (uzdevumi[i].izdarits) {
            uzdevumi.splice(i, 1);
        }
    }
    zimetSarakstu();
});
// no beigām, jo splice pabīda nākamos elementus uz priekšu.
// ejot no sākuma ar diviem izdarītiem pēc kārtas, otrais tika izlaists

zimetSarakstu();

// telefonā pievienots uzdevums datorā neparādās. localStorage glabājas katrā
// pārlūkā atsevišķi, uz serveri nekas netiek sūtīts
