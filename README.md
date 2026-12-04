# Farm-Olsson

Ett bondespel för mobilen. Börja på ett torp och arbeta dig upp till slott: odla med växelbruk, sköt djur, hugg skog, driv sågverk, båtvarv, bryggeriet MicroOlsson och en egen gårdsbutik, och håll koll på budgeten.

## Spela
Öppna `index.html` i en webbläsare, eller slå på GitHub Pages (Settings → Pages → Branch: `main`, mapp `/`). Spelet sparas i webbläsaren. Under Budget finns en sparkod för att flytta spelet mellan enheter.

## Filer
- `index.html` – sidan
- `style.css` – utseendet
- `js/game.js` – grunden: fält, djur, byggnader, hem, butik, budget
- `js/extra.js` – årstider, väder, marknadspriser, uppdrag, bedrifter, lån, djuromsorg, personal, ljud, dag/natt, sparkod
- `js/tutorial.js` – guiden för nya spelare
- `js/cellar.js` – jordkällaren
- `js/more.js` – kök, fruktträdgård, bin, fiske, turism, evenemang, energi, avel, jakt, försäkring, rykte, tidningen, kontrakt, tävlingar och förklaringar
- `js/save.js` – spara till fil, dela som länk och påminnelse om säkerhetskopia
- `js/name.js` – byt namn på gården
- `js/help.js` – guiden över menyer och delar (❓)
- `js/version.js`, `js/check.js`, `version.json` – versionskontroll
- `js/endgame.js` – godset efter slottet: rum, gårdar, titlar, slottsbal, travlopp, kungligt besök och nya släktled
- `js/progress.js` – krav för att flytta och bli gods, nivåkrav för uppdrag
- `js/scenes.js` – egna fönster: köket, jakt, fiske och bryggeriet
- `js/scenes2.js` – fler fönster: sågverket, bikuporna, mjölkning och travloppet
- `js/males.js` – hanar för avel
- `js/breeding.js` – regler för avel: säsong, dräktighet, vila och ungar
- `js/juice.js` – juicepressen i växthuset
- `js/wine.js` – vinodling, vinpress och vinkällare
- `js/staff2.js` – mer personal till bryggeri, kök, sågverk, varv, café, butik, bin, fiske, trädgård och vin
- `js/goods.js` – så hänger varorna ihop, översikt över alla varor
- `js/rep.js` – tips om gårdens rykte
- `js/contract.js` – tydligare kontrakt
- `js/staff3.js` – välj vad personalen gör
- `js/howto.js` – hur man får tag i varor till uppdragen
- `js/upgrades.js` – rykte styr priser, mer mjölk, uppgraderingar för slott och gods, krav på personal
- `js/foreman.js` – förman som väljer grödor på fälten
- `js/spa.js` – spaet som man designar själv
- `js/map.js` – översiktskarta över gården
- `js/freeze.js` – frysen, tacka nej till beställningar, inga omöjliga beställningar
- `js/stable.js` – rader som scrollar i sidled står still när spelet ritas om
- `js/boot.js` – startar spelet och pausar när skärmen släcks

## Ny version
Kör `python3 release.py "Vad som är nytt"` innan du pushar. Då höjs versionsnumret och spelarna får en ruta om att det finns en ny version.
