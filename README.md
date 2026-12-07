# Planiranje izleta

Planiranje izleta je React aplikacija za načrtovanje športnih izletov. Namenjena je ljudem, ki načrtujejo smučanje, surfanje ali gorsko kolesarjenje.

## Kaj lahko preizkusiš

- Preglej deset testnih destinacij. Poišči jih po nazivu in filtriraj po dejavnosti.
- Odpri podrobnosti posamezne destinacije.
- Izberi dejavnost, datum, kraj odhoda in destinacijo. Obrazec prikaže vzorčni načrt z oceno primernosti v katalogu, časom poti, vremenom, prenočiščem ter stroški goriva, nastanitve in opreme.
- Preizkusi obrazca za prijavo in registracijo. Za registracijo morata biti vneseni gesli enaki.

Podatki o poti, vremenu, prenočišču in stroških so testni. Obrazci delujejo v brskalniku brez shranjevanja podatkov. Za poznejšo fazo sta načrtovani povezava z bazo in priprava predlogov z AI.

## Strani

| Stran | Pot |
| --- | --- |
| Domov | `/` |
| Destinacije | `/destinacije` |
| Podrobnosti destinacije | `/destinacije/:id`, na primer `/destinacije/rogla` |
| Načrtovanje izleta | `/nacrtovanje` |
| Prijava | `/prijava` |
| Registracija | `/registracija` |
| Stran 404 | Neobstoječa pot, na primer `/neznano` |

## Namestitev in zagon

Potrebuješ Node.js 24 LTS z npm. Kloniraj repozitorij in v mapi projekta zaženi:

```sh
npm install
npm run dev
```

Odpri lokalni naslov, ki ga izpiše terminal.

```sh
npm run lint
npm run build
npm run preview
```

Ukazi po vrsti pregledajo kodo, pripravijo produkcijsko gradnjo v mapi `dist` in zaženejo njen lokalni predogled.

## Struktura projekta

- `src/components` vsebuje komponente za navigacijo, kartice, obrazce in prikaz načrta.
- `src/pages` vsebuje posamezne strani.
- `src/layouts` vsebuje skupno glavo, nogo in prostor za vsebino strani.
- `src/data` vsebuje testne destinacije in vzorčne podatke za načrt.
- `src/assets` vsebuje ikono aplikacije.
