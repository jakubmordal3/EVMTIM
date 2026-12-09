# EVMTIM
TIM projekt `Event Management` to repozytorium zawiera wyłącznie FE 
### Aby pobrać projekt użyj `clone`. Projekt został skonfigurowany pod komunikacje w stylu REST API.
Po Pobraniu należy doinstalować pakiety npma oraz npxa, ide was poprowadzi
Z tego powodu mocuję dane z pliku db.json używając `npx json-server`
#### 1. run `npx json-server src/data/db.json --port 3001` 
Aby uruchomić wersję na mobile użyj:
#### 2. run `npm run dev -- --host`  
Będąc w tej samej sieci (np. po wifi) można wejść na ipka na mobilce

Używajmy własnych gałęzi które są checkoutowe z oryginalnej tak aby nie zepsuć czyjegoś kodu. Po implementacji można wystawić pull/merge request żeby wciągnąć na główną gałąź. 

Hosting rozwiążę już dla gotowej apki FE i BE aby ograniczyć opłaty za automatyczny reload po każdym pushu w projekcie.
