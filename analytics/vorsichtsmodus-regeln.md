# Regeln: Ergebnisstufe „Vorsichtsmodus“

> **Variante A (MVP).** Grundlage: Logik-PDF „HealthMind – Logik für das Team“ (Abschnitte 2, 3, 6), Kommentar PM Yaryna (14.12.2026), Entscheidung PM 15.12.2026: Logik-PDF ist maßgeblich, BA-02/BA-03.
> Verantwortlich: Halyna Yurkova (DA3). Status: **Entwurf** – Schwellenwerte sind ein Vorschlag, Abstimmung mit PM/BA und ärztliche Prüfung ausstehend.

## 1. Worum es geht
Die Nutzerin / der Nutzer beantwortet 10 feste Fragen. Regeln bestimmen daraus **eine** von drei Stufen:

| Stufe | Wer beschreibt sie | Kurz |
|---|---|---|
| Allgemeine Empfehlungen | DA1 (Oleksandra) | alles in Ordnung |
| **Vorsichtsmodus** | **DA3 (Halyna)** | **es gibt Beschwerden, aber keine Warnzeichen → Tipps + passende Nährstoffe** |
| Ärztliche Abklärung | DA2 (Anton) | Warnzeichen |

Logik-PDF, Abschnitt 3: „Es gibt Symptome → Vorsichtsmodus + relevante Mikronährstoffe.“

## 2. Die 10 Fragen und Antwortwerte
Jede Antwort bekommt einen Wert von 1 (am besten) bis 4 (am schlechtesten). Die Werte werden **nicht angezeigt**; sie dienen nur den Regeln.

| Nr. | Frage | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 1 | Wie fühlen Sie sich heute? | Gut | Leicht müde | Schwach | Schlecht |
| 2 | Wie haben Sie letzte Nacht geschlafen? | Gut | Mittel | Schlecht | Kaum geschlafen |
| 3 | Wie aktiv waren Sie in den letzten Tagen? | Sehr aktiv | Mäßig | Wenig | Gar nicht |
| 4 | Fühlen Sie sich tagsüber müde? | Nein | Manchmal | Oft | Ständig |
| 5 | Haben Sie Schmerzen, Beschwerden oder ungewohnte Empfindungen? | Nein | Leicht | Mäßig | Stark |
| 6 | Wie ist Ihre Stimmung gerade? | Gut | Neutral | Gedrückt | Ängstlich |
| 7 | Wie sind Appetit und Ernährung? | Normal | Vermindert | Gesteigert | Probleme |
| 8 | Wie hoch ist Ihr Stress / Ihre Anspannung? | Niedrig | Mittel | Hoch | Sehr hoch |
| 9 | Haben Sie konkrete Symptome (Kopfschmerzen, Schwindel, Atemnot usw.)? | Nein | 1–2 leichte | Mehrere | Viele oder starke |
| 10 | Wie schätzen Sie Ihren Zustand heute insgesamt ein? | Sehr gut | Gut | Befriedigend | Schlecht |

*Fragen und Antworten nach dem Logik-PDF (Abschnitt 2), Entscheidung PM 15.12.2026: das Logik-PDF ist die Grundlage. Deutsche Texte sind eine Arbeitsübersetzung.*
*Hinweis: Bei Frage 6 ist „Ängstlich“ nicht „schlechter“ als „Gedrückt“, sondern anders; beide zählen für den Zustand „Stimmung“. Bei Frage 7 sind 2–4 gleichwertig „auffällig“.*

## 3. Schwellenwerte (Vorschlag)
Reihenfolge der Prüfung: **zuerst** Ärztliche Abklärung, **dann** Vorsichtsmodus, **sonst** Allgemeine Empfehlungen.

| Stufe | Bedingung |
|---|---|
| Ärztliche Abklärung | Frage 5 = Stark **oder** Frage 9 = Viele oder starke **oder** mindestens 2 Antworten mit Wert 4 bei den Schlüsselfragen 1, 5, 9, 10 **oder** eine Warnbedingung aus der Liste von DA2 |
| **Vorsichtsmodus** | keine Bedingung für „Ärztliche Abklärung“ **und** (**mindestens 3 Antworten mit Wert 2** (≥ 30 %) **oder mindestens 1 Antwort mit Wert 3 oder 4**) |
| Allgemeine Empfehlungen | alle Antworten Wert 1–2 **und höchstens 2 Antworten mit Wert 2** (≤ 20 %) |

**Beispiele**
- Schlaf „Mittel“, Müdigkeit „Manchmal“, Stress „Mittel“, Rest Wert 1 → 3 × Wert 2 → **Vorsichtsmodus**.
- Nur Stress „Mittel“ → 1 × Wert 2 → Allgemeine Empfehlungen.
- Stimmung „Gedrückt“, Rest Wert 1 → 1 × Wert 3 → **Vorsichtsmodus** (+ Hilfekontakte).
- Schmerzen „Stark“ → Ärztliche Abklärung, auch wenn alles andere gut ist.

⚠️ Schwellen mit Oleksandra (DA1) und Anton (DA2) abstimmen, damit sich die Stufen nicht überschneiden; endgültig mit PM abstimmen und ärztlich prüfen.

## 4. Welche Zustände im Vorsichtsmodus angezeigt werden
Nach Logik-PDF, Abschnitt 6. Ein Zustand wird aktiv, wenn seine auslösenden Antworten vorliegen. Angezeigt werden **höchstens 3 Zustände** (BA-02, Q-19), Reihenfolge nach Gewichtung.

| Nr. | Zustand | Auslösende Antworten | Datei |
|---|---|---|---|
| Z-01 | Müdigkeit, Schwäche, wenig Energie | F1 = Leicht müde/Schwach **oder** F4 = Oft/Ständig | `zustand-01-muedigkeit.md` |
| Z-02 | Schlechter Schlaf, Stress, Anspannung | F2 = Schlecht/Kaum geschlafen **oder** F8 = Hoch/Sehr hoch | `zustand-02-schlaf-stress.md` |
| Z-03 | Gedrückte Stimmung, Ängstlichkeit | F6 = Gedrückt/Ängstlich | `zustand-03-stimmung.md` |
| Z-04 | Wenig Bewegung und Müdigkeit | F3 = Wenig/Gar nicht **und** F4 = Oft/Ständig | `zustand-04-bewegung-muedigkeit.md` |
| Z-05 | Kopfschmerzen, Schwindel, ungewohnte Empfindungen | F5 = Leicht/Mäßig **oder** F9 = 1–2 leichte/Mehrere | `zustand-05-kopf-schwindel.md` |
| Z-06 | Appetit / Ernährung | F7 = Vermindert/Gesteigert/Probleme | `zustand-06-appetit.md` |
| Z-07 | Allgemein schlechtes Befinden | F10 = Befriedigend **oder** F1 = Schwach | `zustand-07-befinden.md` |

Wird im Vorsichtsmodus kein Zustand aktiv (z. B. nur mehrere Antworten mit Wert 2 ohne Auslöser), zeigt die Website allgemeine Tipps des Vorsichtsmodus (Abschnitt 6).

## 5. Aktivitätsniveau für heute
Aus Frage 1 (BA-02): Gut → Normale Aktivität; Leicht müde → Leicht bis mäßig; Schwach/Schlecht → Besser ausruhen. Bei „Ärztliche Abklärung“ immer „Besser ausruhen“ (Q-20).

## 6. Allgemeine Tipps im Vorsichtsmodus
- Gönnen Sie sich heute etwas mehr Ruhe und planen Sie Pausen ein.
- Trinken Sie über den Tag verteilt ausreichend Wasser.
- Essen Sie regelmäßig und abwechslungsreich, mit Gemüse, Obst und Vollkorn.
- Ein kurzer Spaziergang an der frischen Luft kann guttun.
- Beobachten Sie, wie es Ihnen in den nächsten Tagen geht. Wenn es nicht besser wird, sprechen Sie mit Ihrer Hausärztin / Ihrem Hausarzt.

## 7. Regeln für den Block „Nährstoffe und Lebensmittel“
1. Nur **Lebensmittel**, keine Nahrungsergänzungsmittel, Tabletten oder Dosierungen.
2. Nutzen nur mit **zugelassener EU-Angabe** (VO (EU) 432/2012, deutsche Fassung).
3. **B-Vitamine einzeln** nennen, nie pauschal „B-Vitamine“ (Entscheidung Halyna, 14.12.).
4. **Vitamin B12 und Folat (B9) immer zusammen** in einem Block zeigen, Formulierung: „wirken im Stoffwechsel eng zusammen“ (nicht „wird ohne … nicht aufgenommen“).
5. Keine Aussage „Sie haben einen Mangel“; Laborwerte nur als „können Sie mit Ihrer Ärztin / Ihrem Arzt besprechen“.
6. Nährstoff immer mit Lebensmitteln zeigen; Werte pro 100 g aus `vitamine-mineralstoffe.md` (Wurzelordner).

## Quellen
- Logik-PDF „HealthMind – Logik für das Team“ (Dez. 2026), Abschnitte 2, 3, 6
- BA-02 Zustandsvorlage, BA-03 Ergebnisbildschirm (14.12.2026)
- VO (EU) 432/2012: https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32012R0432
