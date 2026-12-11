# webizstrade

Rihards Strazds, grupa: ___
GitHub: rix346

Vietne: https://rix346.github.io/webizstrade/

## Kas ir mapē

- `index.html` - sākumlapa ar saitēm uz visiem darbiem
- `vizitkarte/` - pirmā HTML lapa (N1)
- `profils/` - profila lapa ar CSS, galeriju un responsīvo dizainu (N2-N8)
- `todo/` - uzdevumu saraksts (N11)
- `hobiji/` - hobiju saraksts no masīva (N12)
- `uzdevumi/` - uzdevumu saraksts, kas saglabājas ar localStorage (N13)

## N9 komentāri

1. git --version: ___ , strādāju ___
2. GitHub lietotājvārds: rix346
3. "Untracked files" ir faili, kas ir mapē, bet Git tiem vēl neseko. Commitā tie nenonāk, kamēr neizdara git add.
4. Pēc .gitignore git status vairs nerāda melnraksti/, tikai pašu .gitignore failu.
5. Staging ir starpposms starp mapi un commitu. Ar git add izvēlos, ko ielikt nākamajā commitā, ar git commit to saglabāju. Divi soļi, lai vienā commitā varētu ielikt tikai to, kas pieder kopā, nevis visu uzreiz.
6. git restore atgrieza failu tādu, kāds tas bija pēdējā commitā, muļķības pazuda.
7. GitHub redzu tikpat commitu, cik rāda git log --oneline (15).

## N10 komentāri

1. Commitu skaits GitHub un git log --oneline sakrīt.
2. Fails jāsauc index.html, jo serveris, atverot mapes adresi (kas beidzas ar /), pēc noklusējuma meklē tieši index.html. Ar citu nosaukumu adrese bez faila vārda dotu 404.
3. Adrese: https://rix346.github.io/webizstrade/ , gaidīju ___ min.
4. ___
5. ___
6. Saite uz vietni pievienota augšā.
7. Pēc git push GitHub Actions palaiž darbu, kas no repo uztaisa vietni un ieliek to serverī. Tikai kad tas beidzas (zaļais ķeksītis), tiešsaistē ir jaunā versija. Pārlūks vēl var rādīt veco no keša, tāpēc Ctrl+F5. Jauno datumu redzēju pēc ___ min.

Papildu:
- Saite /profils/index.html ar slīpsvītru sākumā aizved uz rix346.github.io/profils/index.html un dod 404. Slīpsvītra nozīmē domēna sākumu, nevis repo mapi.
- melnraksti/ tiešsaistē ir 404, jo tā ir .gitignore un nekad nenonāca GitHub.
