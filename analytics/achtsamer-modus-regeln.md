# Regeln: Ergebnisstufe „Achtsamer Modus“

> **Variante A (MVP).** Grundlage: BA-04 „Fragebogen und Ergebnisregeln“, BA-03 „Ergebnisbildschirm“, BA-02 „Zustandsvorlage“, Plattformtexte UA/DE (BA, Stand 26.12.2026).
> Verantwortlich: Halyna Yurkova (Analystin 2). Status: **Entwurf**, ärztliche Prüfung ausstehend.

## 1. Worum es geht
Nach dem Fragebogen bestimmen die Regeln **eine** von drei Stufen:

| Stufe | Verantwortlich | Kurz |
|---|---|---|
| Allgemeine Empfehlungen | Oleksandra (Analystin 1) | keine Antwort „Oft“ |
| **Achtsamer Modus** | **Halyna (Analystin 2)** | **1–2 × „Oft“ in einem Block → Tipps zu den Zuständen + Nährstoffe und Lebensmittel** |
| Wir empfehlen, ärztlichen Rat einzuholen | Anton (Analyst 3) | Schlüsselfragen, „Oft“ bei Frage 2 und 7 zusammen, Warnzeichen oder 3+ × „Oft“ in einem Block |

Überschrift auf dem Bildschirm (Block B-02): „Zeit, etwas mehr auf sich zu achten“ (`T-34`, Entwurf, Prüfung durch Übersetzer ausstehend). „Achtsamer Modus“ (`T-33`) ist nur der Arbeitsname im Team.

## 2. Fragebogen und Antworten
- Einstiegsfrage „Was passt gerade besser zu Ihnen?“: Antwort 1 oder 2 → Fragebogen; Antwort 3 „Ich werde bereits ärztlich begleitet“ → kein Fragebogen, keine Stufe.
- Etappe 1 (alle): Block „Emotionaler Zustand“ (Fragen 1–9, Schlüsselfrage 9), Block „Körperliches Wohlbefinden“ (Fragen 10–22, Schlüsselfrage 19).
- Etappe 2 „Symptome“ (Fragen 23–30): nur wenn in einem Block 1–2 × „Oft“ vorliegt und die Stufe „Wir empfehlen, ärztlichen Rat einzuholen“ noch nicht erreicht ist.
- Antworten: **Oft** (mehrmals pro Woche) / **Selten** (ab und zu, 1–3 Mal in 2 Wochen) / **Nie** (kein Mal).
- Keine Punkte: Nur „Oft“ ist ein Signal. Ausnahme: Fragen 26, 27, 28 (siehe Abschnitt 3).

## 3. Schwellenwerte
Gezählt wird **in jedem Block einzeln** (Emotional, Körperlich, Symptome). Es gilt die **strengste** Stufe aus allen Blöcken.

| Stufe | Bedingung (eine reicht) |
|---|---|
| Wir empfehlen, ärztlichen Rat einzuholen | „Oft“ bei Frage 9, 19 oder 30 **oder** „Oft“ bei Frage 2 und 7 zusammen **oder** „Selten“ / „Oft“ bei Frage 26, 27 oder 28 **oder** 3+ × „Oft“ in einem Block |
| **Achtsamer Modus** | keine Bedingung für die Arzt-Stufe **und** 1–2 × „Oft“ in mindestens einem Block |
| Allgemeine Empfehlungen | keine Antwort „Oft“ und keine Warnzeichen |

**Beispiele**
- Emotionaler Block: „Oft“ bei Frage 3 und 5, sonst „Selten“ / „Nie“ → **Achtsamer Modus**, Zustand Z-02.
- Frage 10 „Oft“, in Etappe 2 alles „Nie“ → **Achtsamer Modus**, Zustand Z-01.
- Frage 20 „Oft“ → Etappe 2 → **Achtsamer Modus**, Zustand Z-06.
- Emotionaler Block 1 × „Oft“, körperlicher Block 3 × „Oft“ → Wir empfehlen, ärztlichen Rat einzuholen.
- Frage 27 „Selten“ → Wir empfehlen, ärztlichen Rat einzuholen.
- Frage 2 und 7 „Oft“ → keine Etappe 2, Wir empfehlen, ärztlichen Rat einzuholen, Zustand Z-03.
- Nur Frage 2 „Oft“, in Etappe 2 alles „Nie“ → **Achtsamer Modus**, Zustand Z-03.

## 4. Zustände im Achtsamen Modus
Jede Antwort „Oft“ aktiviert den Zustand ihrer Frage. Angezeigt werden **höchstens 3 Zustände**: zuerst die mit den meisten „Oft“, bei Gleichstand nach Nummer. Keine Gewichtung.

| Nr. | Zustand | Etappe 1: „Oft“ bei Frage | Etappe 2: „Oft“ bei Frage | Datei |
|---|---|---|---|---|
| Z-01 | Müdigkeit, Schwäche, wenig Energie | 10, 11, 13, 14 | – | `zustand-01-muedigkeit.md` |
| Z-02 | Schlechter Schlaf, Stress, Anspannung | 3, 4, 5, 6, 8, 12, 16 | 29 | `zustand-02-schlaf-stress.md` |
| Z-03 | Gedrückte Stimmung, Ängstlichkeit | 1, 2, 7, 9 | – | `zustand-03-stimmung.md` |
| Z-04 | Wenig Bewegung und Müdigkeit | 15, 18, 21 | – | `zustand-04-bewegung-muedigkeit.md` |
| Z-05 | Kopfschmerzen, Schwindel, ungewohnte Empfindungen | 22 | 25, 30 | `zustand-05-kopf-schwindel.md` |
| Z-06 | Appetit und Ernährung | 20 | 23, 24 | `zustand-06-appetit.md` |
| Z-07 | Allgemein schlechtes Befinden | 17, 19 | – | `zustand-07-befinden.md` |

Fragen 26, 27, 28 aktivieren keinen Zustand, sie ändern nur die Stufe. „Oft“ bei Frage 9, 19 oder 30 sowie „Oft“ bei Frage 2 und 7 zusammen aktivieren den Zustand, die Stufe ist dann „Wir empfehlen, ärztlichen Rat einzuholen“.

## 5. Ergebnisbildschirm im Achtsamen Modus
Reihenfolge der Blöcke (BA-03):

| Block | Inhalt | Quelle |
|---|---|---|
| B-02 | Stufe: Icon, Überschrift „Zeit, etwas mehr auf sich zu achten“, ein Satz | `T-34` |
| B-12 | „Auswertung Ihres Zustands“: 2–4 kurze Zeilen aus den Antworten, z. B. „Müdigkeit: oft“ | Antworten |
| B-04 | Ihr Zustand: bis zu 3 Zustände (Name, Kurzbeschreibung, Ursachen) | `zustand-*.md` |
| B-05 | Was Sie jetzt tun können: 2–3 Tipps | `zustand-*.md` |
| B-06 | Was Sie unterstützen kann: Nährstoffe mit Lebensmitteln | `zustand-*.md`, `vitamine-mineralstoffe.md` |
| B-14 | Gut zu wissen: 1–2 Fakten mit Quelle | `gut-zu-wissen-achtsamer-modus.md` |
| B-07 | Wann Sie ärztlichen Rat einholen sollten: Zeichen aus den Zuständen + vollständige Liste der Warnzeichen (immer geöffnet), darunter Zeile „Hilfetelefone: Bereich „Info““ | `zustand-*.md`, `T-47`, `T-64` |
| B-08 | Was Sie mit Ihrer Ärztin oder Ihrem Arzt besprechen können: Laborwerte + Link zum Ratgeber | `zustand-*.md` |
| B-10 | Hinweis (Disclaimer) | `zustand-*.md` |
| B-11 | Button „Erneut starten“, Links zu den Ratgebern | `T-46` |

Keine Telefonnummern auf dem Ergebnisbildschirm (nur im Footer „Info“). Kein Block B-13 (Themenauswahl), kein Aktivitätsniveau.

## 6. Regeln für den Block „Nährstoffe und Lebensmittel“
1. Nur **Lebensmittel**, keine Nahrungsergänzungsmittel, Tabletten oder Dosierungen.
2. Nutzen nur mit **zugelassener EU-Angabe** (VO (EU) 432/2012, deutsche Fassung).
3. **B-Vitamine einzeln** nennen, nie pauschal „B-Vitamine“.
4. **Vitamin B12 und Folat (B9) immer zusammen** in einem Block zeigen, Formulierung: „wirken im Stoffwechsel eng zusammen“ (nicht „wird ohne … nicht aufgenommen“).
5. Keine Aussage „Sie haben einen Mangel“; Laborwerte nur als „können Sie mit Ihrer Ärztin oder Ihrem Arzt besprechen“.
6. Nährstoff immer mit Lebensmitteln zeigen; Werte pro 100 g aus `vitamine-mineralstoffe.md`.

## Quellen
- BA-04 Fragebogen und Ergebnisregeln, Abschnitte 4–9 (Stand 26.12.2026)
- BA-03 Ergebnisbildschirm (Stand 26.12.2026)
- BA-02 Zustandsvorlage (Stand 26.12.2026)
- VO (EU) 432/2012: https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32012R0432
