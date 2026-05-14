# C2S frontend

Frontend WEB in React + Vite for FONIS project C2S 2026,

## Setup

```bash
# Download the project
git clone https://github.com/matija-radovic/c2s-26-front.git

# Copy .env.example into .env file
cp .env.example .env

# Install dependencies and run the app localy
npm install
npm run dev
```

## Korisni linkovi
- dizajn - https://www.figma.com/design/vlI5lftMry5cSrIlcHTpGy/C2S-2026
- sajt - biće

## Workflow

U nastavku pravila za vreme projekta:

---

### Git (Gitflow):
* `main` - produkciono spremna grana
* `development` - svi zavrseni feature-i
### 
* `feature/<ime-grane>`
* `bugfix/<ime-grane>`
* `chore/<ime-grane>` - sredjivanje fajlova/brisanje mrtvog koda itd.

Nakon sto je sporedna grana (feature, bugfix...) spojena sa `development` granom briše se na GitHub-u obavezno.

Merge sporedne grane u `development`granu  se radi isključivo putem _**PULL REQUEST-a**_ na github-u.

---
### Konvencije Imenovanja
Sve se kuca na **ENGLESKOM** - nazivi sekcija, css klasa, funkcija, komentara i dr.

Konvencija imenovanja stari u JavaScript-u je _**camelCase**_ (npr. `exampleVariable`).

Komponente/Klase i sl. _**PascalCase**_ (npr. `ComponentExample`).

Konstante se pišu u velikim slovima u _**snake_case**_-u (npr. `CONST_EXAMPLE`)

CSS klase se pišu u _**kebab-case**_-u i SCSS fajlovi imaju isti naziv kao i komponente i u njima stoji kod iskljucivo vezan za tu komponentu i nista drugo

---
### Ostalo

1. **Sekcije**


Sobzirom da cemo imati samo dve stranice - glavnu stranicu i stranicu za prijavu, sve sekcije idu u okviru foldera stranice main - ovako (dodacemo AgendaSection kao primer):

```
├───public
└───src
    ├───assets
    ├───pages
    │   ├───main
    |   │   └───AgendaSection
    |   |       ├───AgendaSection.tsx
    |   |       ├───AgendaSection.scss
    |   |       └───index.tsx (za re-export)
    │   └───test
    ├───shared
    │   ├───components
    │   │   ├───-layout
    │   │   └───Section
    │   ├───contexts
    │   ├───css
    │   └───hooks
    ...
```

Svaku sekciju uokvirite sa `Section` komponentom da bi stranice zadrzale konzistentnost (`Section` komponenta ima predefinisane stilove za jednu odredjenu sekciju):

```tsx
import { Section } from '@shared/components'
const YourSection = () => {
    //... Vaš kod
    return (
        <Section heading="naslov">
            <div>
                {/* Vaši elementi i komponente*/}
            <div>
            <div>...</div>
        </Section>
    )
}
```

2. **Deljeni kod**

Sve ide pod `./src/shared` folderom u odgovarajuci folder kao sto su npr. `Button`, `Heading` i ostalo

3. **Slike, Fontovi i sl.**

Sve slike idu u jedan od dva foldera:
- public
- assets

*_sidenote: Kad stavljate alt tag na `img` komponente, ako ne znate šta, stavite prazno._

### Public folder
U okviru public foldera idu svi asseti čije ime mora da ostane takvo kako jeste - favicon, fontovi itd.

Slike u public folderu ne mogu da budu optimizovane.

```tsx
// primer koriscenja slika iz public
const Slika = () => <img src="/image.png">
```


### Assets folder
Vazi sve suprotno od public foldera. Za optimizaciju slika koristi se vite-imagetools, i trenutno ima jedan predefinisan stil (mozete ga naći u okviru `vite.config.ts` pod nazivom `"defaultopt"`) koj mozete koristiti (u nastavku kako) ali mozete i vi da pravite custom odmah u okviru importa, evo kako:

**Predefinisan tip** — primenjuje `w=300;600&format=avif;webp&as=picture` automatski, TypeScript vidi `Picture`:
```tsx
import image from '@assets/image.png?defaultopt'
```

**Proizvoljna optimizacija** — na kraju importa stavite `&as=<tip>` da bi TypeScript znao sta dobijate:

```tsx
// Picture objekat (responzivni <picture> element sa vise formata)
// https://github.com/JonasKruckenberg/imagetools/blob/main/packages/core/src/types.ts#L93
import picture from '@assets/image.jpeg?w=300&format=webp&as=picture'

// ImageMetadata objekat (sirini, visina, format i dr. metadata)
import meta from '@assets/image.jpg?as=metadata'

// srcset string (za <img srcSet={...}>)
// ukoliko navedete jedan width/format isto ovo koristite al stavite u src
import srcset from '@assets/image.png?w=400;800;1200&format=webp&as=srcset'

// Catch-all &imagetools tag - vraca Picture, koristite kad ne stavljate &as=
import img from '@assets/image.png?w=400;600&imagetools'
```

Slike iz asset foldera se koriste ovako:
```tsx
import image from '@assets/image.png'
const Slika = () => <img src={image.img.src} alt="" />
```


Takođe ukoliko je potrebno da se mnogo slika importuje, vite ima mogućnost importovanja svih fajlova iz jednog foldera. Pogledajte link - https://vite.dev/guide/features#glob-import


## Korisno
Vase promene u okviru test foldera se nece commitovati. Ukoliko zelite da vratite test folder i fajlove kako je bilo mozete da pokrenete komandu `restore:test`:
```bash
npm run restore:test
```

# Bitno
Srećno!