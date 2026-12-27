# Městečko usíná

Večerní hra na mafii pro 4 až 20 lidí kolem jednoho telefonu. Jde nainstalovat jako aplikace a po prvním otevření funguje i bez internetu.

## Nahrání na GitHub Pages

1. Na GitHubu založ nový veřejný repozitář, třeba `MesteckoPalermo`.
2. Zvol **Add file → Upload files**, nahraj všechny soubory z této složky (ne samotný zip) a potvrď **Commit changes**.
3. Otevři **Settings → Pages**, u **Branch** vyber `main` a `/ (root)` a dej **Save**.
4. Za pár minut hra poběží na `https://mazaj75.github.io/MesteckoPalermo/`.

## Instalace do telefonu

- **Android:** otevři adresu v Chromu a klepni na Nainstalovat do telefonu.
- **iPhone:** otevři adresu v Safari, pak Sdílet → Přidat na plochu.

## Aktualizace

Uprav soubor na GitHubu a ulož ho. Číslo verze se nikde nemění. Aplikace si novou verzi `index.html` stáhne při otevření nebo návratu do ní, pokud je online. Rozehranou hru nepřeruší, počká na úvodní obrazovku. GitHub zveřejní změnu obvykle do několika minut.

Název hry a texty rolí jsou na začátku skriptu v `index.html` (`TITLE` a `ROLES`). Název pod ikonou je v `manifest.webmanifest`; u už nainstalované aplikace se může změnit později nebo až po nové instalaci.

Písma Yeseva One a Alegreya Sans: SIL Open Font License 1.1.
