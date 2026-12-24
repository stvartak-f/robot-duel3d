# Robot Duel – 2D hra, 3D online lobby (hra je ešte vo vývoji)

Tento balík obsahuje Godot projekt aj zdroj webového relay servera.

## Godot verzia

Otvor `Godot_Project/project.godot` v Godot 4.3 a spusti F5. Bežná hra a zápasy sa vykresľujú v 2D. Po kliknutí na **HRAŤ ONLINE** sa otvorí oddelená 3D lobby, ktorá zobrazuje panel Hráča 1 a možnosti vytvoriť alebo pripojiť sa do miestnosti.

Mobilné ovládanie online zápasu obsahuje smerové tlačidlá, podržateľné tlačidlo streľby a dotykové oblasti pre päť kariet. Zvuk sa dá vypnúť tlačidlom alebo klávesom M. Deck nemá pevný limit kariet.

## Webová verzia

Webový relay server je v priečinku `Web_Server`. Godot Web export treba vytvoriť pomocou Godot 4.3 a nainštalovaných Web export templates. Spusti v tomto priečinku:

- Linux/macOS: `./build_web.sh`
- Windows: `build_web.bat`

Skript vytvorí `Godot_Project/web/index.html` a skopíruje ho do `Web_Server/public/index.html`.

**Pozor:** `Web_Server/public/index.html` v dodanom balíku je pôvodný nahratý export. Kým nespustíš build skript s Godot 4.3, nebude obsahovať nové zmeny z aktuálneho zdrojového kódu.

## Spoločné online miestnosti

Desktop Godot a webová verzia používajú ten istý WebSocket relay server. Godot desktop má predvolenú adresu `https://robot-duel3d.onrender.com`; webová verzia použije doménu, z ktorej bola načítaná. Hráči si môžu poslať rovnaký 4-miestny kód miestnosti.

## Nasadenie

V priečinku `Web_Server` nastav Render službu s Build Command `npm install` a Start Command `npm start`. Health-check cesta je `/health`. Po spustení `build_web` nahraď webový obsah a nasaď celý priečinok `Web_Server` na Render.

Tento balík sám osebe nemení existujúce nasadenie na Render; na zmenu živej stránky je potrebné nasadiť aktualizovaný `Web_Server`.
