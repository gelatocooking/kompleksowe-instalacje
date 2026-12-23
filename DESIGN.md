# Design system — ThermoArt

> Ten dokument opisuje aktualny interfejs renderowany przez aplikację. Przy zmianach wizualnych najpierw aktualizuje się komponenty zgodnie z obecnym wyglądem, a dokument dopisuje tylko wtedy, gdy zatwierdzony wygląd rzeczywiście się zmienia.

## Charakter strony

Strona prezentuje firmę instalacyjną z Płońska. Główne cechy widoku to niebieski hero z fotografią, białe sekcje z granatowym tekstem, karty z delikatnymi błękitnymi obrysami oraz duże, czytelne CTA. Układy są responsywne przy breakpointcie `850px`.

## Fundamenty wizualne

### Tokeny zdefiniowane w CSS

| Token | Wartość | Rola |
| --- | --- | --- |
| `--blue` | `#0b5cf0` | Hero, CTA, ikony i akcenty marki |
| `--blue-hover` | `#0648c9` | Hover niebieskich CTA |
| `--blue-dark` | `#0752dc` | Dodatkowy odcień niebieski |
| `--ink-heading` | `#111` | Nagłówki na jasnym tle |
| `--ink-body` | `#111944` | Tekst treści |
| `--ink-muted` | `#777` | Tekst pomocniczy |
| `--surface` | `#fff` | Jasne powierzchnie |
| `--surface-blue` | `#eaf3ff` | Jasnoniebieska powierzchnia i hover |
| `--border-blue` | `#cfe4ff` | Obrysy kart |
| `--font-sans` | `Arial, Helvetica, sans-serif` | Font strony i komponentów |
| `--container` | `1220px` | Maksymalna szerokość `.container` |
| `--radius-control` | `12px` | Przyciski i kontrolki |
| `--radius-image` | `16px` | Zdjęcia i kompaktowe karty |
| `--radius-card` | `20px` | Karty i większe zdjęcia |
| `--radius-featured` | `24px` | Wyróżniona karta usługi |
| `--stroke-subtle` | `1.5px` | Delikatne obrysy |
| `--space-1`…`--space-7` | `8, 12, 16, 24, 32, 48, 64px` | Skala odstępów |
| `--space-label-gap` | `10px` | Gap ikony w labelu |
| `--space-label-gap-mobile` | `8px` | Gap ikony w labelu na mobile |
| `--type-h2` | `40px`; `30px` do `850px` | Bazowa rola H2 |
| `--type-section-body` | `18px`; `16px` do `850px` | Wspólny lead pod H2 i opis sekcji |
| `--type-form-label` | `20px`; `18px` do `850px` | Etykiety pól formularza, waga `600` |

W CSS pozostają również legacy-tokeny `--ink`, `--body`, `--line` i `--pale`, używane przez starsze, niepowiązane z głównymi komponentami reguły. Nie są równoważne tokenom `--ink-*` i `--surface-*`.

### Typografia

- Fontem jest Arial/Helvetica. Bazowy tekst dokumentu ma kolor `--ink` (`#242833`); sekcje treści zwykle ustawiają `--ink-body` (`#111944`), a nagłówki `--ink-heading` (`#111`).
- Strona ma jeden H1 w hero: biały, `clamp(43px, 3.55vw, 62px)`, waga `700`, line-height `1.02`, letter-spacing `-1.6px`; do `850px` `clamp(38px, 10vw, 54px)` i line-height `1.05`.
- H2 zależy od sekcji. Oferta i sekcje główne używają zwykle `40px/1.08`, a do `850px` `30px/1.08`. Wprowadzenie oferty na mobile ma `34px`; nagłówek zakresu instalacji i nagłówek listy lokalizacji mają `29px`.
- Label sekcji ma `25px/600` desktop i `18px` do `850px`; ikona ma `30px`, a na mobile `24px`.
- Leady bezpośrednio pod H2 używają wspólnego minimum `18px/1.45` desktop i `16px/1.45` do `850px`. Żaden lead pod H2 nie może być mniejszy od tekstu pod wspierającym H3.
- H3 kart jest rolą lokalną. Rozmiary zależą od komponentu: standardowa karta usługi `22px`, karta wyróżniona `29px`, karta powodu `clamp(20px, 1.9vw, 27px)`.

### Kontenery, karty i interakcje

- `.container` ma maksymalnie `1220px` i marginesy automatyczne. Węższy widok ma boczny gutter `36px`; desktopowy bazowy gutter to `48px`.
- Główny breakpoint układu to `850px`. Strona respektuje `prefers-reduced-motion` dla przewijania i przejść.
- `.surface-card` zapewnia białe tło, obrys `1.5px solid var(--border-blue)` i radius `20px`. Karty mogą nadpisać powierzchnię, układ i radius zgodnie ze swoim wariantem.
- Elementy interaktywne mają wspólny widoczny focus: żółty obrys `3px` z offsetem `3px`. CTA i linki kart mają osobne stany hover.
- Każdy biały, wypełniony przycisk na niebieskim tle używa modifiera `button--on-blue`: hover ustawia `--blue`, biały tekst i biały obrys.
- Każdy biały przycisk na białym tle używa modifiera `button--on-white`, również wariant obrysowany: hover ustawia `--blue`, biały tekst i biały obrys. Reguła obowiązuje na całej stronie; modifier należy dodać wyłącznie wtedy, gdy tło przycisku i powierzchnia za nim są białe. Białe przyciski na niebieskim tle zachowują osobny modifier `button--on-blue`.
- Ikony z `components/icons.tsx` są SVG oparte na `currentColor` i domyślnie dekoracyjne (`aria-hidden`). Ikony będące jedyną treścią linku dostają etykietę na linku.
- Zdjęcia używają `next/image`, w tym `fill` w kadrowanych kontenerach. Każde informacyjne zdjęcie ma alt.

## Kontrakty powtarzalnych komponentów

| Komponent | Kontrakt i warianty |
| --- | --- |
| `SectionLabel` | Ikona oraz tekst przez props/children; opcjonalny `className`; wspólny kolor, rozmiar i gap. |
| `SectionHeading` | Składa label, H2 i opcjonalny opis; `align: left/center`, `size: feature/standard/compact`. Sekcje mogą doprecyzować typografię przez klasę kontekstową. |
| `ButtonLink` | Link wyglądający jak przycisk; `primary`, `light`, `phone`, `outline`; ikona i pozycja `start/end`. Klasy `button--on-blue` i `button--on-white` określają hover białych przycisków zależnie od tła. `button--on-white` stosuje się też do białych akcji kart i natywnego przycisku wyboru pliku na białej powierzchni. |
| `.surface-card` | Wspólna bazowa powierzchnia karty; komponent może jawnie ustawić wariant featured/compact. |
| `ServiceCard` | Numer, ikona, tytuł, opis, zdjęcie, tekst akcji, wariant `featured`; dane przekazywane z listy usług. |
| `ChecklistItem` | Tekst jako children oraz wspólny check w niebieskim kole. |
| `ProjectCTA` | Tytuł, opis, adres i etykieta CTA; używany pod zakresem instalacji. |
| `ReasonCard` | Ikona, tytuł i opis w karcie powodów. |
| `ServiceAreaListItem` | Wiersz listy: numer, pinezka i nazwa obszaru; indeks i treść z danych. |
| `RealizationCard` | Zdjęcie z alt, tytuł, opis, link oraz opcjonalny wariant featured. |
| `ReviewCard` | Karta opinii Google z treścią i autorem; brak przekazanej opinii pokazuje jawny placeholder. |

Sekcje bez osobnego komponentu danych (hero, stopka) są zapisane bezpośrednio w `src/app/page.tsx`. Warto wydzielić ich powtarzalne elementy przy rozbudowie, zachowując istniejący wygląd.

## Struktura strony i aktualny wygląd

### 1. Nawigacja

- Niebieski pasek o wysokości `104px`, białe logo po lewej i nawigacja po prawej.
- Linki: Usługi, O nas, Lokalizacja, Opinie, Kontakt. Dalej znajduje się biały przycisk „Bezpłatna wycena”, ikona telefonu i ikona Facebooka.
- Menu ma umiarkowany biały font (`clamp(15px, 1.15vw, 18px)`), CTA jest uppercase z niebieskim tekstem. Na hover biały przycisk wyceny przechodzi na `--blue` z białym tekstem i obrysem. Telefon i Facebook to ikony z etykietami dostępnymi.
- Do `850px` pasek ma minimum `72px`, może zawijać menu do osobnego wiersza; logo jest mniejsze, a linki mają `11px`.

### 2. Hero i pasek korzyści

- Hero desktopowe ma dwie stykające się kolumny: niebieski panel tekstowy `49%` i zdjęcie `51%`. Wysokość panelu: `calc(100svh - 254px)`; nagłówek strony ma `104px`, pasek korzyści minimum `150px`.
- Panel tekstowy ma padding po lewej `clamp(32px, 4.6vw, 88px)`, po prawej `clamp(28px, 3vw, 56px)` i jest wycentrowany pionowo.
- Kolejność treści: lokalizacja „Płońsk, Ciechanów i okolice”, H1, dwa akapity, dwa CTA, notka o przesłaniu projektu.
- Lokalizacja: biała pinezka `30px`, gap `14px`, tekst `25px/700`; mobile `21px` ikona i `17px` tekst.
- Główny tekst i uzupełnienie są białe, max-width `720px`, `clamp(18px, 1.35vw, 22px)`, line-height `1.3`, waga `500`. Uzupełnienie ma górny margines `13px`; mobile tekst `17px`.
- CTA układają się elastycznie w wierszu, gap `12px`, margines górny `24px`. Mają minimum `56px`, padding poziomy `25px`, radius `12px`, font `21px/700`, ikony `24px`. W hero wycena jest przezroczysta z białym obrysem, a telefon biały z niebieskim tekstem. Hover wyceny daje białe tło i niebieski tekst; hover telefonu daje główne niebieskie tło `--blue`, biały tekst i biały obrys. Mobile: minimum `52px`, padding `16px`, font `15px`.
- Notka projektu jest biała, ma ikonę dokumentu `31px`, gap `15px`, tekst `19px/600` i margines górny `18px`; mobile tekst `14px`.
- Zdjęcie `/hero-underfloor-heating.jpg`, `object-fit: cover`, `object-position: center 68%`, alt opisuje ogrzewanie podłogowe w nowym domu. Jest priorytetowe. Mobile: wysokość `70vw`, minimum `300px`; treść i zdjęcie układają się pionowo.
- Pasek korzyści ma cztery kolumny z ikoną po lewej i tekstem po prawej. Minimum elementu `78px`, gap `19px`, padding poziomy `28px`, pionowe separatory. Ikony `54px`, tekst `clamp(17px, 1.5vw, 22px)`. Mobile siatka `2 × 2`, element minimum `74px`, padding `8px 10px`, ikony `32px`, tekst `14px`.
- Korzyści w kolejności: kompleksowe instalacje w nowych domach, 15 lat doświadczenia, wycena na podstawie projektu, Płońsk/Ciechanów i okolice.

### 3. Oferta — „Nasze usługi”

- Białe tło bez dekoracji wystającej u dołu sekcji. Padding desktop `32px 0 34px`, mobile `32px`.
- Kolejność: wyśrodkowany label z ikoną domu, H2, opis, pięć kart, główne CTA.
- Label: `25px/600`, ikona `30px`, gap `12px`; mobile `18px`, ikona `24px`, gap `9px`.
- H2 jest wyśrodkowany, czarny, `40px`, waga `600`, line-height `1.08`. Tytuł ma jawne złamanie wiersza na desktopie; na mobile `<br>` jest ukryte, font `34px`.
- Opis ma max-width `1180px`, kolor `#101943`, `19px/1.32`; mobile `14px/1.45`.
- Desktopowa siatka ma trzy kolumny `1.14fr 1fr 1fr`, dwa wiersze minimum `290px` i gap `14px`. Pierwsza karta zajmuje lewą kolumnę i dwa rzędy; cztery następne wypełniają prawą część. Mobile końcowo używa jednej kolumny z gapem `12px`.
- Standardowa karta ma białą powierzchnię, obrys `1.5px #cfe4ff`, radius `20px`, padding `15px 16px` i subtelny cień. Góra ma ikonę `78px` na jasnym tle, separator tekstu `2px`, tytuł `22px/600`, opis `14px/1.32`. Zdjęcie ma `100px` wysokości i radius `16px`. Akcja ma obrys `1.5px`, radius `12px`, minimum `39px`, tekst `17px/700` i strzałkę `22px`.
- Wyróżniona karta ma niebieski gradient, radius `24px`, padding `20px 22px 18px`, białe teksty i ikonę `100px` na białej powierzchni. Tytuł `29px`, opis `16px`; zdjęcie elastyczne, minimum `220px`, biała ramka i radius `24px`. Akcja biała, minimum `54px`, tekst `22px`.
- Standardowe karty na mobile mają padding `18px`, dopasowaną wysokość, ikonę `52px`, tytuł `18px`, opis `13px`, zdjęcie `125px` i akcję `15px`. Wyróżniona ma minimum `390px`, padding `14px`, ikonę `60px`, zdjęcie minimum `145px`, CTA `19px`.
- Akcja standardowa na hover przechodzi w `#eaf3ff`, obrys `#76adff` i subtelny cień. Przycisk wyróżnionej karty pozostaje biały, hover `#e8f0ff`.
- CTA „Zapytaj o wycenę instalacji”: niebieskie, białe litery, radius `16px`, minimum `65px`, padding `10px 40px`, gap `16px`, ikona `28px`, font końcowy `25px/700`; mobile minimum `54px`, padding `18px`, font `17px`. Hover używa `--blue-hover` i cienia.

### 4. Nowe budownictwo

- Biała sekcja, padding desktop `72px 0 34px`, mobile `49px 0 30px`.
- Wprowadzenie: dwie równe kolumny z gapem `38px`; po lewej label, H2 i dwa akapity; po prawej zdjęcie. Mobile jedna kolumna, tekst przed zdjęciem, gap `22px`.
- H2 „Budujesz dom? Powierz nam wykonanie instalacji od początku” jest czarny, max-width `680px`, wspólna skala H2, marginesy `12px 0 16px`. Teksty akapitów są granatowe, max-width `670px`, `19px/1.4`, margines dolny `16px`; mobile `16px`.
- Zdjęcie `/hero-underfloor-heating.jpg`, alt o ogrzewaniu podłogowym w budowanym domu, minimum `390px`, radius `20px`, kadr `center 55%`. Mobile `58vw`, maksymalnie `380px`, radius `16px`.
- H3 zakresu ma odstęp `38px` od wprowadzenia, margines dolny `25px`; lista ma dwie kolumny, gap `22px 11px`, bez punktorów. Mobile tytuł `29px`, lista jedna kolumna, gap `9px`.
- `ChecklistItem`: biały panel, obrys `1.5px #cfe4ff`, radius `16px`, minimum `62px`, padding `10px 19px`, gap `16px`, tekst `18px/1.3`; niebieskie koło `35px` i biały check `22px`. Mobile: minimum `56px`, padding `9px 13px`, tekst `15px`, koło `31px`, check `19px`.
- `ProjectCTA` jest niebieskim paskiem bezpośrednio pod listą: margines górny `43px`, radius `20px`, minimum `106px`, padding `19px 25px`, trzy kolumny i gap `26px`. Tytuł ma biały separator po prawej; opis max-width `395px`, `17px/1.35`; białe CTA minimum `56px`, font `20px`. Hover białego CTA przechodzi na `--blue` z białym tekstem i obrysem. Mobile jedna kolumna, gap `12px`, margines `25px`, radius `16px`; CTA pełnej szerokości, minimum `52px`, font `16px`.

### 5. O firmie

- Białe tło, padding desktop `68px 0 72px`, mobile `48px 0 52px`.
- Label „O firmie” i H2 „Dlaczego warto powierzyć nam instalacje?” są wyśrodkowane. H2 jest czarny, `40px/600`, line-height `1.08`; mobile `30px`, label `18px`.
- Cztery karty powodów układają się na desktopie w dwie kolumny z gapem `22px`; mobile w jedną kolumnę z gapem `12px`.
- `ReasonCard` ma białe tło, błękitny obrys `1.5px`, radius `16px`, minimum `188px` i padding `25px 24px`. Ikona zajmuje lewy panel z pionowym separatorem; tekst ma tytuł granatowy `clamp(20px, 1.9vw, 27px)` i opis `18px/1.4`.
- Mobile karta ma minimum `145px`, padding `17px 14px`, radius `16px`, ikonę `48px`, tytuł `19px` i opis `15px/1.4`.
- CTA „Poznaj ThermoArt” jest niebieskie z białym tekstem, radius `16px`, minimum `65px`, margines górny `60px`, padding poziomy `40px`, font końcowy `25px/700`. Mobile pełna szerokość, minimum `54px`, margines `28px`, font `17px`.

### 6. Nasze realizacje

- Białe tło; sekcja ma padding `82px 0 92px`, mobile `50px 0 60px`.
- Nagłówek sekcji jest wyrównany do lewej: label, czarny H2 i granatowy opis. H2 `40px/600`; opis max-width `1120px`, `17px/1.45`.
- Trzy realizacje: pierwsza wyróżniona i dwie standardowe. Siatka desktopowa ma dwie kolumny i dwa rzędy; featured po lewej zajmuje oba rzędy. Karty mają biały panel, jasnoniebieski obrys `1.5px`, radius `20px`, padding `13px`.
- Karty standardowe pokazują zdjęcie i tekst w dwóch kolumnach. Featured ma zdjęcie nad tekstem. Tytuł korzysta ze wspólnej typografii nagłówków treści. Opisy kart, np. „Montaż instalacji i rozdzielaczy”, używają tego samego rozmiaru co leady pod H2: `18px/1.45` desktopowo i `16px/1.45` mobilnie. Link jest niebieski z ikoną strzałki.
- Mobile karty są pionowe; zdjęcie jest nad tekstem, wysokość `54vw` ograniczona do `330px`, radius `16px`; odstęp między kartami `13px`.

### 7. Obszar działania

- Sekcja ma białe tło, niebieskie łukowe dekoracje za treścią, padding desktop `74px 0 94px`, mobile `48px 0 65px`.
- Sekcja znajduje się bezpośrednio po „Nowym budownictwie”. Desktop układa treść w dwie kolumny: lewa kolumna z label, H2 i dwoma akapitami; prawa z H3 „Gdzie działamy?” i numerowaną listą. Obie kolumny zaczynają się w osi wspólnego kontenera; lewa kolumna nie ma dodatkowego lewego paddingu. Gap jest responsywny `clamp(46px, 6vw, 90px)`. Mobile układa kolumny pionowo z gapem `27px`.
- H2 jest czarny, max-width `680px`, skala `--type-h2`; leady są granatowe, max-width `680px`, minimum `18px/1.45` desktop i `16px/1.45` mobile.
- H3 listy jest wyrównany do lewej, `clamp(34px, 3.3vw, 48px)`, waga `600`; mobile `32px`.
- Lista zawiera Płońsk i okolice, Ciechanów i okolice, Brody, Nasielsk, Sochocin oraz Warszawę i okolice po uzgodnieniu zakresu. Każdy wiersz ma numer, niebieską pinezkę `48px` i nazwę `clamp(20px, 2.1vw, 29px)/700`. Wiersze mają minimum `88px` i jasny separator; lista kończy się mocniejszą błękitną linią.
- Mobile wiersz ma minimum `70px`, pinezkę `35px`, numer `20px`, nazwę `clamp(17px, 4.5vw, 21px)`.

### 8. Stopka i pływający telefon

- Stopka korzysta z powierzchni `--blue`, białego tekstu, wspólnego kontenera i odstępów z tokenów. Używa prawdziwego logo `/thermoart-logo-white.png` z zachowanymi proporcjami.
- Górna część stopki ma cztery kolumny: logo, kontakt, oferta i skróty. Nagłówki używają skali `clamp(18px, 1.5vw, 22px)` i wagi `700`, nawiązującej do skalowania tekstu korzyści w hero; odnośniki i dane używają `--type-section-body`. Ikony są białe, oparte na `currentColor`.
- Kontakt korzysta z danych istniejących na stronie: numeru telefonu, adresu e-mail i obszaru Płońsk/Ciechanów i okolice. Oferta pobiera tytuły z tej samej listy co karty usług. Skróty prowadzą do istniejących sekcji.
- Pod kolumnami jest separator z białym obrysem oraz dolny wiersz z nazwą ThermoArt. Nie ma odnośnika do polityki prywatności, bo projekt nie ma takiej strony.
- Do `850px` stopka przechodzi w dwie kolumny, a logo zajmuje całą szerokość siatki.
- Pływający link telefonu jest przyklejony do lewego dolnego rogu (`14px`, `15px`), niebieski, biały tekst, radius `25px`, ikona telefonu i cień. Ma dostępny label „Zadzwoń: +48 572 186 526”.

## Sekcje zapisane w CSS, ale niewyrenderowane

- Sekcja opinii jest renderowana po realizacjach, a FAQ bezpośrednio po opiniach. Nawigacja „Opinie” prowadzi do `#opinie`.
- Pozostają również style `.suppliers-section` i `.suppliers-placeholder`, bez odpowiadającego komponentu w aktualnym drzewie strony.
- Nie traktować tych nieużywanych reguł jako części aktualnego wyglądu strony. Po decyzji o przywróceniu sekcji należy opisać ich realny komponent i pozycję w kolejności strony.

## Zasada utrzymania zgodności

1. Obecny render strony jest punktem odniesienia dla zmian wizualnych.
2. Powtarzalny element powinien być komponentem przyjmującym treść i wariant przez propsy lub dane; nie kopiować jego markup do sąsiedniej sekcji.
3. Nagłówek treści budować z `SectionHeading`, jeśli odpowiada układowi sekcji. Sekcje z inną kompozycją mogą używać `SectionLabel` razem z lokalnym H2, zachowując role i kolory opisane w dokumencie.
4. Link CTA budować z `ButtonLink`, jeśli jest wizualnie przyciskiem. Link tekstowy pozostaje zwykłym odnośnikiem.
5. Zmiana wyglądu wymaga najpierw uzgodnionej zmiany strony, a następnie aktualizacji tego dokumentu na podstawie wdrożonego widoku.
6. Przy każdej zmianie zachować alt obrazów, etykiety dostępności ikon/linków, focus klawiatury i brak poziomego przewijania.

## Wspólna typografia nagłówków wewnątrz treści

Wspólny token `--type-content-heading: clamp(20px, 1.9vw, 27px)` dotyczy nagłówków w contentcie sekcji: tytułów kart „O firmie” (np. „Doświadczenie w instalacjach”), tytułów kart realizacji (np. „Ogrzewanie podłogowe w nowym domu”) oraz nazw miejscowości (np. „Płońsk i okolice”). Wszystkie używają Arial/Helvetica, `font-weight: 600`, `line-height: 1.15` i `letter-spacing: -0.4px`. Dotyczy to także wariantu wyróżnionej karty realizacji oraz mobile. Kolory pozostają zgodne z rolą i powierzchnią danego elementu.

Ta wspólna reguła nie obejmuje H2 pod labelami sekcji, takich jak „Dlaczego warto powierzyć nam instalacje?”, nagłówków wprowadzenia sekcji ani sekcji oferty. Zachowują one własne role opisane wyżej; oferta pozostaje typograficznym wyjątkiem.

## Wspierające nagłówki H3

Nagłówki „Co możemy wykonać w Twoim domu?” i „Gdzie działamy?” są wspierającymi śródtytułami wewnątrz treści sekcji. Mają osobny token `--type-supporting-heading`: `34px` na desktopie, `26px` do `850px`, `font-weight: 600`, `line-height: 1.12` i `letter-spacing: -0.7px`. Reguła dotyczy tylko tych dwóch H3; nie obejmuje wszystkich H3, tytułów kart ani H2 pod labelami sekcji.

## Waga H1 i H2

Wszystkie H1 i H2, również H2 oferty, mają `font-weight: 700`. Ta zmiana dotyczy wyłącznie wagi; rozmiary, kolory, interlinia i pozostałe odstępy typograficzne pozostają zgodne z opisem poszczególnych sekcji.

## Sekcja opinii klientów

- Sekcja znajduje się po realizacjach. Ma białe tło, wspólny kontener, centralny `SectionHeading` z niebieskim labelem „Opinie klientów”, czarnym H2 „Co mówią o nas klienci?” oraz granatowym opisem. H2 korzysta ze wspólnej skali `--type-h2` (`40px`, `30px` do `850px`) i wagi `700`; opis używa `--type-section-body` (`18px`, `16px` do `850px`).
- Pod nagłówkiem są trzy równe karty w jednym wierszu desktopowym. Karty mają białą powierzchnię, delikatny błękitny obrys, radius `16px` i układ: znak Google, treść opinii, separator, ikona autora i nazwa.
- Karty zawierają krótkie fragmenty trzech opinii opublikowanych w obecnej sekcji opinii na stronie ThermoArt: Dawida Bisialskiego, Michała Chrzanowskiego i Mariusza Zuchowskiego. Nie są to placeholdery.
- Pod kartami jest centralny `ButtonLink` w wariancie `primary`, z etykietą „Zobacz opinie w Google” i ikoną strzałki. Zachowuje wspólną wysokość, font, padding i radius przycisku; klasa sekcji ustawia tylko szerokość oraz margines.
- Do `850px` karty układają się w jedną kolumnę, a CTA wypełnia szerokość kontenera. Karta i tekst zachowują czytelne odstępy.

## Sekcja najczęstszych pytań

- Sekcja znajduje się bezpośrednio po opiniach. Korzysta z białej powierzchni, wspólnego kontenera i obrysu `--stroke-subtle` w kolorze `--border-blue`, z radius `--radius-card`.
- Panel ma dwie kolumny desktopowe. Lewa zawiera wspólny `SectionLabel` „Najczęstsze pytania”, H2 „Pytania o instalacje hydrauliczne i grzewcze” w skali H2 oraz niebieską kompozycję ikon instalacji. Prawa kolumna zawiera akordeon FAQ.
- Każdy wiersz pytania jest natywnym `<details>/<summary>` dla obsługi klawiaturą i bez JavaScript. Pierwsze pytanie startuje otwarte. Wiersze mają błękitne separatory i niebieski znak plus/minus. Odpowiedź jest akapitem w skali tekstu sekcji.
- Pytania dotyczą wyceny, zakresu kompleksowych instalacji, samego ogrzewania podłogowego, pomp ciepła, kotłowni gazowych, przygotowania do wyceny i obszaru działania.
- Do `850px` panel przechodzi w jedną kolumnę: lewy panel nad listą pytań; padding i typografia korzystają z mobilnej skali systemu.

## Sekcja kontaktowa

- Sekcja znajduje się po FAQ i przed stopką. Używa wspólnego kontenera, białej powierzchni i odstępów z tokenów skali.
- Układ desktopowy ma dwie kolumny. Lewa zawiera `SectionHeading` z labelem „Bezpłatne zapytanie ofertowe”, H2, leadem oraz niebieskim CTA i obrysowanym linkiem telefonu. Prawa kolumna to biała `.surface-card` z formularzem.
- Formularz zawiera imię, telefon, e-mail, miejscowość, rodzaj instalacji, termin, opis i opcjonalne pole projektu. Etykiety są niebieskie, używają tokenu `--type-form-label` (`20px/600`, `18px` do `850px`); pola używają `--type-section-body`, `--radius-control`, `--border-blue` i widocznego focusu.
- Pole projektu jest szeroką, białą strefą wyboru z przerywanym błękitnym obrysem, niebieską ikoną uploadu i opisem plików. Cała strefa otwiera natywny wybór pliku; hover stosuje regułę `button--on-white`.
- Do `850px` kolumny układają się pionowo. Pola formularza pozostają w dwóch kolumnach tam, gdzie jest miejsce, a dłuższe pola zajmują pełną szerokość.
- W projekcie nie ma serwerowej obsługi zgłoszeń. Formularz otwiera domyślny program pocztowy przez `mailto:`; załączony w przeglądarce plik trzeba dodać ręcznie do wiadomości.
