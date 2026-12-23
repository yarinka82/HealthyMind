# Zweig „Ich werde bereits ärztlich begleitet“ & Allgemeiner Inhalt (DE)

> **Hauptdatei für die Website (DE).** Ukrainische Erklärung für das Team: `allgemeiner-inhalt-ja-zweig-ua.md`.
> **Variante A (MVP, Paket 7С).** Grundlage: Trello-Ticket „Аналітик 3 — загальний контент і гілка «Так» - Звернутися до лікаря“, `BA-04-questionnaire-rules.md`, `BA-checklists-draft.md`, `BA-platform-texts-UA-DE.md` (Stand 21.12.2026).
> Verantwortlich: Anton Kulik (DA2 / Analyst 3). Status: **Entwurf (aktualisiert auf 7С)**.

---

## 1. Wann dieser Bildschirm angezeigt wird
Der allgemeine Inhalt (ohne Start des Hauptfragebogens und ohne persönliche Auswertung) wird angezeigt, wenn bei der Einstiegsfrage **„Was passt gerade besser zu Ihnen?“ (`T-06`)** folgende Option gewählt wird:
- **Option 3 (`T-09`, früher Zweig „Ja“):** *„Ich werde bereits ärztlich begleitet“* *(offene Frage `Q-37`: Alternative „Ich bin derzeit in ärztlicher Betreuung“)*.

---

## 2. Bildschirm-Texte für MVP (`T-12`–`T-18`, `T-48`)

### 2.1 Hauptmeldung (`T-12`)
> Schön, dass Sie ärztlich begleitet werden. Dann besprechen Sie Ihre Fragen am besten mit Ihrer Ärztin oder Ihrem Arzt. Allgemeine Tipps zu Schlaf, Ernährung und Bewegung finden Sie hier.

### 2.2 Kurz-Warnhinweis (Pflichttext laut Trello-Ticket)
> Dies ist keine medizinische Beratung und keine Behandlung. Es handelt sich ausschließlich um allgemeine Tipps für einen gesunden Lebensstil.

### 2.3 Die 5 Checklisten auf diesem Bildschirm (`CL-01`–`CL-05`, siehe `analytics/content/checklists/`)
| ID | Titel auf dem Bildschirm (`T-13`–`T-17`) | Checklisten-Datei |
|---|---|---|
| `CL-01` | Gesunder Schlaf (`T-13`) | `content/checklists/cl-01-gesunder-schlaf.md` |
| `CL-02` | Ein Teller für den Tag (`T-14`) | `content/checklists/cl-02-ein-teller-fuer-den-tag.md` |
| `CL-03` | Bewegung im Alltag (`T-15`) | `content/checklists/cl-03-bewegung-im-alltag.md` |
| `CL-04` | Wasser und Pausen (`T-16`) | `content/checklists/cl-04-wasser-und-pausen.md` |
| `CL-05` | Wann zur Ärztin oder zum Arzt? (`T-17`) | `content/checklists/cl-05-wann-zum-arzt.md` |

*(Diese 5 Checklisten werden sowohl hier als auch auf der Ergebnisseite „Allgemeine Empfehlungen“ angezeigt. Detaillierte Artikel folgen erst nach dem MVP.)*

### 2.4 Allgemeine Alltagstipps (kompakt)
- **Regelmäßige Mahlzeiten:** Essen Sie ausgewogen und regelmäßig — mit Gemüse, Obst, Vollkornprodukten und ausreichend Eiweiß.
- **Ausreichend trinken:** Trinken Sie über den Tag verteilt regelmäßig Wasser oder ungesüßten Tee (sofern Ihre Ärztin oder Ihr Arzt keine andere Trinkmenge empfohlen hat).
- **Erholsamer Schlaf:** Versuchen Sie, möglichst gleichbleibende Schlafens- und Aufstehzeiten einzuhalten und den Abend ruhig ausklingen zu lassen.
- **Sanfte Bewegung im Alltag:** Kurze Spaziergänge an der frischen Luft oder leichte Bewegung im eigenen Tempo können das Wohlbefinden unterstützen — im Rahmen dessen, was für Sie ärztlich unbedenklich ist.
- **Pausen und Erholung:** Planen Sie kurze Erholungspausen im Alltag ein und achten Sie auf Ihre Belastungsgrenzen.

### 2.5 Fußzeile & Navigation
- **Keine Telefonnummern auf diesem Bildschirm** (`BA-03`, `BA-04` Abschnitt 11 — Notrufnummern stehen ausschließlich unter „Info“ im Footer).
- **Fußzeilen-Disclaimer (`T-48`):** *„Diese Tipps sind allgemeiner Natur und sollen ein gesundes Gleichgewicht unterstützen. Sie sind keine medizinische Empfehlung. Wenn Sie Vitamine oder Nahrungsergänzungsmittel einnehmen möchten, sprechen Sie mit Ihrer Ärztin oder Ihrem Arzt: Auch ein Zuviel kann schaden.“*
- **Button (`T-18`):** `Zur Startseite`

---

## 3. Themenliste: Allgemeiner Inhalt (Ausbaustufe nach MVP)

> **Status:** Strukturierter Themenkatalog für Ausbaustufe nach MVP. Alle Inhalte bleiben strikt nicht-diagnostisch, ohne Nahrungsergänzungsmittel/Dosierungen und ohne Facharztempfehlungen.

### Kategorie A: Schlaf & Erholung
| ID | Typ | Thema | Kurzbeschreibung (sicherer Fokus) |
|---|---|---|---|
| GC-01 | Artikel | Grundlagen guter Schlafhygiene | Licht, Raumtemperatur, Abendroutine und regelmäßige Zeiten |
| GC-02 | Checkliste | Gesunder Schlaf (`CL-01` im MVP) | 7 einfache Gewohnheiten für ruhigeres Einschlafen |
| GC-03 | Artikel | Erholung im Alltag: Warum kurze Pausen wichtig sind | Mikropausen, Augen- und Kopfentlastung bei Bildschirmarbeit |

### Kategorie B: Ernährung & Trinken (nur Lebensmittel)
| ID | Typ | Thema | Kurzbeschreibung (sicherer Fokus) |
|---|---|---|---|
| GC-04 | Checkliste | Ein Teller für den Tag (`CL-02` im MVP) | Praktische Kombination aus Gemüse, Vollkorn, Eiweiß und Wasser |
| GC-05 | Checkliste | Wasser und Pausen (`CL-04` im MVP) | Einfache Erinnerungen für regelmäßiges Trinken und Pausen |
| GC-06 | Artikel | Mikronährstoffe in alltäglichen Lebensmitteln | Übersicht, in welchen Lebensmitteln wichtige Vitamine und Mineralstoffe vorkommen (`vitamine-mineralstoffe.md`, ohne Dosierungen) |

### Kategorie C: Bewegung & Alltagsbalance
| ID | Typ | Thema | Kurzbeschreibung (sicherer Fokus) |
|---|---|---|---|
| GC-07 | Artikel | Sanfte Bewegung ohne Überforderung | Spazierengehen, Dehnen und Aktivität im eigenen Tempo |
| GC-08 | Checkliste | Bewegung im Alltag (`CL-03` im MVP) | 6 Mini-Erinnerungen für mehr Bewegung über den Tag |

### Kategorie D: Stress & emotionales Gleichgewicht
| ID | Typ | Thema | Kurzbeschreibung (sicherer Fokus) |
|---|---|---|---|
| GC-09 | Artikel | Einfache Atem- und Entspannungsübungen | Kurze, alltagstaugliche Techniken zum Runterkommen |
| GC-10 | Checkliste | Was mir bei Anspannung guttut | Persönliche Ideenliste für kleine Auszeiten |

### Kategorie E: Ärztliche Abklärung & Vorsorge
| ID | Typ | Thema | Kurzbeschreibung (sicherer Fokus) |
|---|---|---|---|
| GC-11 | Checkliste | Wann zur Ärztin oder zum Arzt? (`CL-05` im MVP) | Allgemeine Warnsignale ruhig erklärt, ohne Diagnosen und ohne Facharztnamen |
| GC-12 | Artikel | Beschwerdetagebuch richtig führen | Wie man Schlaf, Energie und Symptome kurz notiert — als Hilfe für die Ärztin / den Arzt |
| GC-13 | Artikel | Laborwerte verstehen — Orientierung vor dem Gespräch | Warum Labor-Referenzwerte individuell sind (`laborwerte-blut.md`) |

---

## 4. Redaktionelle Prüfliste für jeden neuen Inhalt
- [ ] Offizielle Quelle (DGE, WHO, EFSA, gesund.bund.de o. ä.) für jeden Punkt hinterlegt.
- [ ] Keine Diagnosen, keine Heilversprechen, keine Facharztnamen.
- [ ] Keine Nahrungsergänzungsmittel, Tabletten oder Dosierungen.
- [ ] Ruhiger Ton ohne Panikwörter (*„sofort“*, *„dringend“*, *„gefährlich“*).
- [ ] Pflicht-Disclaimer `T-48` aus `disclaimers.md` eingebunden.
