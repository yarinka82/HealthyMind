# Zweig „Ja“ & Allgemeiner Inhalt (Artikel- und Checklisten-Themen) (DE)

> **Hauptdatei für die Website (DE).** Ukrainische Erklärung für das Team: `allgemeiner-inhalt-ja-zweig-ua.md`.
> **Variante A (MVP).** Grundlage: Trello-Ticket „Аналітик 3 — загальний контент і гілка «Так» - Звернутися до лікаря“, BA-Schema „Як працює платформа (7С)“ (18.12.2026), GitHub Wiki „Правила роботи“.
> Verantwortlich: Anton Kulik (DA2 / Analyst 3). Status: **Entwurf**.

---

## 1. Wann dieser Bildschirm angezeigt wird
Der allgemeine Inhalt (ohne persönliche Empfehlungen und ohne Start des Hauptfragebogens) wird in zwei Fällen angezeigt:
1. **Einstiegsfrage = „Ja“** (*„Haben Sie diagnostizierte chronische Erkrankungen?“* / Variante 2: *„Haben Sie chronische Erkrankungen, wegen derer Sie in Behandlung oder ärztlicher Betreuung sind?“*).
2. **Einstiegsfrage = „Ich weiß nicht“** und mindestens eine der drei Klärungsfragen (**U2** Symptome oder **U3** regelmäßige Medikamente) wird mit **„Ja“** oder **„Ja, manchmal“** beantwortet.

---

## 2. Bildschirm-Texte für MVP (Zweig „Ja“ / Abbruch)

### 2.1 Kurz-Warnhinweis (Pflichttext)
> Dies ist keine medizinische Beratung und keine Behandlung. Es handelt sich ausschließlich um allgemeine Tipps für einen gesunden Lebensstil.

### 2.2 Hauptmeldung
- **Bei Zweig „Ja“:**
  > Da bei Ihnen eine diagnostizierte chronische Erkrankung vorliegt, kann nur Ihre Ärztin oder Ihr Arzt persönliche Empfehlungen geben. Unsere Plattform führt keine Diagnostik und keine Behandlung durch.
- **Bei Zweig „Ich weiß nicht“ (mit mindestens einem „Ja“ / „Ja, manchmal“):**
  > Es gibt Faktoren, die ärztliche Aufmerksamkeit erfordern. Wir empfehlen Ihnen, zunächst eine Ärztin oder einen Arzt zu konsultieren.

### 2.3 Allgemeine Tipps für einen gesunden Lebensstil (MVP-Inhalt)
*(Hinweis laut BA-Schema 7С: Im MVP gibt es noch keine voll ausgearbeiteten Artikel oder interaktiven Checklisten — auf dem Bildschirm werden diese kurzen, sicheren Alltagstipps angezeigt.)*

- **Regelmäßige Mahlzeiten:** Essen Sie ausgewogen und regelmäßig — mit Gemüse, Obst, Vollkornprodukten und ausreichend Eiweiß.
- **Ausreichend trinken:** Trinken Sie über den Tag verteilt regelmäßig Wasser oder ungesüßten Tee (sofern Ihre Ärztin oder Ihr Arzt keine andere Trinkmenge empfohlen hat).
- **Erholsamer Schlaf:** Versuchen Sie, möglichst gleichbleibende Schlafens- und Aufstehzeiten einzuhalten und den Abend ruhig ausklingen zu lassen.
- **Sanfte Bewegung im Alltag:** Kurze Spaziergänge an der frischen Luft oder leichte Bewegung im eigenen Tempo können das Wohlbefinden unterstützen — im Rahmen dessen, was für Sie ärztlich unbedenklich ist.
- **Pausen und Stressabbau:** Planen Sie kurze Erholungspausen im Alltag ein und achten Sie auf Ihre Belastungsgrenzen.
- **Ärztliche Begleitung:** Besprechen Sie neue Beschwerden oder geplante Veränderungen im Lebensstil immer mit Ihrer Ärztin oder Ihrem Arzt.

### 2.4 Sichtbare Zusatzblöcke
- **Warnzeichen-Block + Notruf `112` / `116 117`** (aus `disclaimers.md`, Abschnitt 3–4).
- **Fußzeilen-Disclaimer:** *„Diese Hinweise sind allgemeiner Natur und dienen der Unterstützung einer gesunden Balance. Sie stellen keine medizinische Empfehlung dar.“*

---

## 3. Themenliste: Allgemeiner Inhalt (Artikel & Checklisten)

> **Status:** Strukturierter Themenkatalog für Ausbaustufe nach MVP (bzw. als kompakte Informationskarten, falls das Team im MVP einzelne Themen ergänzt). Alle Inhalte bleiben strikt nicht-diagnostisch, ohne Nahrungsergänzungsmittel/Dosierungen und ohne Facharztempfehlungen.

### Kategorie A: Schlaf & Erholung
| ID | Typ | Thema | Kurzbeschreibung (sicherer Fokus) |
|---|---|---|---|
| GC-01 | Artikel | Grundlagen guter Schlafhygiene | Licht, Raumtemperatur, Abendroutine und regelmäßige Zeiten |
| GC-02 | Checkliste | Abend-Checkliste für ruhigeres Einschlafen | 5–7 einfache Schritte für die letzte Stunde vor dem Schlafen |
| GC-03 | Artikel | Erholung im Alltag: Warum kurze Pausen wichtig sind | Mikropausen, Augen- und Kopfentlastung bei Bildschirmarbeit |

### Kategorie B: Ernährung & Trinken (nur Lebensmittel)
| ID | Typ | Thema | Kurzbeschreibung (sicherer Fokus) |
|---|---|---|---|
| GC-04 | Artikel | Ausgewogener Teller im Alltag | Praktische Kombination aus Gemüse, Vollkorn, Eiweiß und guten Fetten |
| GC-05 | Checkliste | Trinkgewohnheiten im Alltag prüfen | Einfache Erinnerungen für regelmäßiges Trinken über den Tag |
| GC-06 | Artikel | Mikronährstoffe in alltäglichen Lebensmitteln | Übersicht, in welchen Lebensmitteln wichtige Vitamine und Mineralstoffe vorkommen (Verweis auf `vitamine-mineralstoffe.md`, ohne Dosierungen) |

### Kategorie C: Bewegung & Alltagsbalance
| ID | Typ | Thema | Kurzbeschreibung (sicherer Fokus) |
|---|---|---|---|
| GC-07 | Artikel | Sanfte Bewegung ohne Überforderung | Spazierengehen, Dehnen und Aktivität im eigenen Tempo |
| GC-08 | Checkliste | Kleine Bewegungspausen für Zuhause und Büro | 5-Minuten-Impulse für mehr Bewegung im Alltag |

### Kategorie D: Stress & emotionales Gleichgewicht
| ID | Typ | Thema | Kurzbeschreibung (sicherer Fokus) |
|---|---|---|---|
| GC-09 | Artikel | Einfache Atem- und Entspannungsübungen | Kurze, alltagstaugliche Techniken zum Runterkommen |
| GC-10 | Checkliste | Was mir bei Anspannung guttut | Persönliche Ideenliste für kleine Auszeiten (inkl. Hilfekontakte bei starker Belastung) |

### Kategorie E: Vorbereitung auf den Arztbesuch & Vorsorge
| ID | Typ | Thema | Kurzbeschreibung (sicherer Fokus) |
|---|---|---|---|
| GC-11 | Checkliste | Vorbereitung auf das Arztgespräch | Welche Fragen, Beobachtungen und bestehenden Medikamente man notieren kann |
| GC-12 | Artikel | Beschwerdetagebuch richtig führen | Wie man Schlaf, Energie und Symptome kurz notiert — als Hilfe für die Ärztin / den Arzt |
| GC-13 | Artikel | Laborwerte verstehen — Orientierung vor dem Gespräch | Warum Labor-Referenzwerte individuell sind und immer ärztlich besprochen werden (Verweis auf `laborwerte-blut.md`) |

---

## 4. Redaktionelle Prüfliste für jeden neuen Artikel / jede Checkliste
- [ ] Keine Diagnosen, keine Heilversprechen, keine Facharztnamen.
- [ ] Keine Nahrungsergänzungsmittel, Tabletten oder Dosierungen.
- [ ] Bei chronischen Erkrankungen Hinweis enthalten: Änderungen im Lebensstil mit der Ärztin / dem Arzt abstimmen.
- [ ] Pflicht-Disclaimer aus `disclaimers.md` eingebunden.

